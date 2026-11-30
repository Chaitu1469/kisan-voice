/// <reference lib="webworker" />
import { env, pipeline } from '@huggingface/transformers';
import { LanguageCode, OfflineModelId } from '../types';

export const OFFLINE_MODEL_CACHE_KEY = 'kisan-voice-asr-models-v1';

// Configure ONNX Runtime Web WASM cleanly for zero-CDN offline operation
env.cacheKey = OFFLINE_MODEL_CACHE_KEY;
env.useBrowserCache = true;
env.allowRemoteModels = true;
env.allowLocalModels = false;
env.useWasmCache = true;

if (env.backends?.onnx?.wasm) {
  const wasmEnv = env.backends.onnx.wasm as Record<string, unknown>;
  wasmEnv.wasmPaths = '/ort/';
  wasmEnv.proxy = false;
  // Cross-origin isolation is absent on standard deployments; single-threaded WASM avoids SharedArrayBuffer crashes on Android/Chrome
  wasmEnv.numThreads = typeof SharedArrayBuffer !== 'undefined' && self.crossOriginIsolated ? 2 : 1;
}

let activePipeline: ((audio: Float32Array, options?: Record<string, unknown>) => Promise<any>) | null = null;
let loadedModelId: OfflineModelId | null = null;
let activeDownloadCancelled = false;

const WHISPER_LANG_NAMES: Record<LanguageCode, string> = {
  en: 'english',
  te: 'telugu',
  hi: 'hindi',
  ta: 'tamil',
  kn: 'kannada',
  mr: 'marathi',
  bn: 'bengali',
  gu: 'gujarati',
  pa: 'punjabi',
  or: 'oriya'
};

interface WorkerRequest {
  id: string;
  type: 'load' | 'transcribe' | 'cancel' | 'unload' | 'ping';
  modelId?: OfflineModelId;
  localFilesOnly?: boolean;
  audioPcm16k?: Float32Array;
  language?: LanguageCode;
}

const fileProgressMap = new Map<string, { loaded: number; total: number }>();
let highestProgressPercent = 0;

function emitProgress(requestId: string, modelId: OfflineModelId, file: string, loaded: number, total: number) {
  if (file) {
    fileProgressMap.set(file, { loaded, total });
  }
  let aggLoaded = 0;
  let aggTotal = 0;
  for (const entry of fileProgressMap.values()) {
    aggLoaded += entry.loaded;
    aggTotal += entry.total;
  }
  const rawPct = aggTotal > 0 ? Math.min(99, Math.round((aggLoaded / aggTotal) * 100)) : 0;
  // Ignore transient 99% spikes caused by tiny config JSONs completing before large ONNX weights register
  const isOnlyMetadataSoFar = aggTotal < 5 * 1024 * 1024;
  const displayPct = isOnlyMetadataSoFar ? Math.min(rawPct, 5) : Math.max(highestProgressPercent, rawPct);
  highestProgressPercent = displayPct;
  self.postMessage({
    id: requestId,
    type: 'progress',
    modelId,
    file,
    loaded: aggLoaded,
    total: aggTotal,
    progressPercent: displayPct
  });
}

self.addEventListener('message', async (ev: MessageEvent<WorkerRequest>) => {
  const req = ev.data;
  if (!req) return;

  if (req.type === 'ping') {
    self.postMessage({ id: req.id, type: 'pong', loadedModelId });
    return;
  }

  if (req.type === 'cancel') {
    activeDownloadCancelled = true;
    self.postMessage({ id: req.id, type: 'cancelled' });
    return;
  }

  if (req.type === 'unload') {
    activePipeline = null;
    loadedModelId = null;
    fileProgressMap.clear();
    self.postMessage({ id: req.id, type: 'unloaded' });
    return;
  }

  if (req.type === 'load') {
    const modelId: OfflineModelId = req.modelId || 'Xenova/whisper-tiny';
    activeDownloadCancelled = false;
    fileProgressMap.clear();
    highestProgressPercent = 0;

    try {
      if (loadedModelId === modelId && activePipeline) {
        self.postMessage({ id: req.id, type: 'loaded', modelId });
        return;
      }

      // Keep env.allowRemoteModels = true & local_files_only = false so Transformers.js checks Browser Cache API
      // (`kisan-voice-asr-models-v1`) first and loads cached HuggingFace weights offline without throwing allowLocalModels=false.
      env.allowRemoteModels = true;
      env.useBrowserCache = true;

      const startMs = performance.now();
      const dbg = (message: string) => self.postMessage({ type: 'debug', message });
      dbg(`Creating pipeline for ${modelId} (offlineCacheMode=${Boolean(req.localFilesOnly)}, wasmPaths=${String((env.backends?.onnx?.wasm as any)?.wasmPaths)}, numThreads=${String((env.backends?.onnx?.wasm as any)?.numThreads)})`);
      const pipe = await pipeline('automatic-speech-recognition', modelId, {
        dtype: 'q8',
        device: 'wasm',
        progress_callback: (info: any) => {
          if (activeDownloadCancelled) return;
          if (info?.status === 'initiate' || info?.status === 'done' || info?.status === 'ready') {
            dbg(`${info.status}: ${info.file || info.name || ''}`);
          }
          if (info?.status === 'progress' && typeof info.loaded === 'number' && typeof info.total === 'number') {
            emitProgress(req.id, modelId, String(info.file || 'model'), info.loaded, info.total);
          }
        }
      });
      dbg(`Pipeline ready in ${Math.round(performance.now() - startMs)}ms`);

      if (activeDownloadCancelled) {
        self.postMessage({ id: req.id, type: 'error', error: 'Model load cancelled by user' });
        return;
      }

      activePipeline = pipe as unknown as (audio: Float32Array, options?: Record<string, unknown>) => Promise<any>;
      loadedModelId = modelId;
      const loadTimeMs = Math.round(performance.now() - startMs);
      self.postMessage({ id: req.id, type: 'loaded', modelId, loadTimeMs });
    } catch (err: any) {
      activePipeline = null;
      loadedModelId = null;
      self.postMessage({
        id: req.id,
        type: 'error',
        error: err?.message || 'Failed to load Whisper ONNX model into Web Worker'
      });
    } finally {
      env.allowRemoteModels = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
    }
    return;
  }

  if (req.type === 'transcribe') {
    if (!activePipeline) {
      self.postMessage({ id: req.id, type: 'error', error: 'Offline Whisper worker is not initialized yet.' });
      return;
    }
    const audio = req.audioPcm16k;
    if (!audio || audio.length < 1600) {
      self.postMessage({ id: req.id, type: 'transcript', text: '', latencyMs: 0 });
      return;
    }

    try {
      const t0 = performance.now();
      const langName = WHISPER_LANG_NAMES[req.language || 'en'] || 'english';
      const output = await activePipeline(audio, {
        language: langName,
        task: 'transcribe',
        chunk_length_s: 30,
        stride_length_s: 5,
        return_timestamps: false
      });
      const latencyMs = Math.round(performance.now() - t0);
      const rawText = Array.isArray(output) ? output[0]?.text : output?.text;
      const cleanedText = String(rawText || '')
        .replace(/\[BLANK_AUDIO\]|\(music\)|\[music\]/gi, '')
        .trim();
      self.postMessage({
        id: req.id,
        type: 'transcript',
        text: cleanedText,
        latencyMs
      });
    } catch (err: any) {
      self.postMessage({
        id: req.id,
        type: 'error',
        error: err?.message || 'Offline Whisper inference error'
      });
    }
  }
});
