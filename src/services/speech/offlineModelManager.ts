import { LanguageCode, OfflineModelCatalogItem, OfflineModelId, OfflineModelStatus } from '../../types';

export const OFFLINE_MODEL_CACHE_KEY = 'kisan-voice-asr-models-v1';
const MODEL_META_STORAGE_KEY = 'kisan_voice_offline_models_v1';

export const OFFLINE_MODEL_CATALOG: OfflineModelCatalogItem[] = [
  {
    modelId: 'Xenova/whisper-tiny',
    name: 'Whisper Tiny Multilingual (q8)',
    approxSizeMb: 41,
    ramRequirementMb: 220,
    recommendedFor: 'Android & lower-RAM devices (fastest load & inference)',
    languageAccuracyNote: 'Good for English & short Hindi phrases; basic/limited on complex Telugu.'
  },
  {
    modelId: 'Xenova/whisper-base',
    name: 'Whisper Base Multilingual (q8)',
    approxSizeMb: 76,
    ramRequirementMb: 380,
    recommendedFor: 'Desktop Chrome/Edge & >= 3GB RAM phones',
    languageAccuracyNote: 'Better multilingual accuracy across English, Hindi, and Telugu.'
  }
];

interface PersistedModelRecord {
  modelId: OfflineModelId;
  cachedVersion: string;
  verifiedAt: number;
  cachedBytes: number;
  fileCount: number;
}

export class OfflineModelManager {
  private selectedModelId: OfflineModelId = 'Xenova/whisper-tiny';
  private statuses: Map<OfflineModelId, OfflineModelStatus> = new Map();
  private listeners: ((status: OfflineModelStatus) => void)[] = [];
  private worker: Worker | null = null;
  private isWorkerReady = false;
  private activeLoadPromise: Promise<boolean> | null = null;
  private lastLocalTranscription: {
    status: 'not_tested' | 'working' | 'failed';
    latencyMs?: number;
    timestamp?: string;
    error?: string;
  } = { status: 'not_tested' };
  private pendingRequests = new Map<
    string,
    { resolve: (val: any) => void; reject: (err: Error) => void; timer: number }
  >();

  constructor() {
    for (const item of OFFLINE_MODEL_CATALOG) {
      this.statuses.set(item.modelId, {
        modelId: item.modelId,
        name: item.name,
        approxSizeMb: item.approxSizeMb,
        ramRequirementMb: item.ramRequirementMb,
        state: 'not_downloaded',
        progressPercent: 0,
        downloadedBytes: 0,
        totalBytes: item.approxSizeMb * 1024 * 1024
      });
    }
    this.syncPersistedState().catch(() => {});
  }

  public subscribe(cb: (status: OfflineModelStatus) => void): () => void {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  private emit(modelId: OfflineModelId) {
    const st = this.getStatus(modelId);
    this.listeners.forEach((cb) => {
      try {
        cb(st);
      } catch {}
    });
  }

  public getSelectedModelId(): OfflineModelId {
    return this.selectedModelId;
  }

  public setSelectedModelId(modelId: OfflineModelId): void {
    if (OFFLINE_MODEL_CATALOG.some((m) => m.modelId === modelId)) {
      this.selectedModelId = modelId;
    }
  }

  public getStatus(modelId: OfflineModelId = this.selectedModelId): OfflineModelStatus {
    return {
      ...(this.statuses.get(modelId) || {
        modelId,
        name: modelId,
        approxSizeMb: 78,
        ramRequirementMb: 240,
        state: 'not_downloaded',
        progressPercent: 0,
        downloadedBytes: 0,
        totalBytes: 78 * 1024 * 1024
      })
    };
  }

  public isAnyModelCachedReady(): OfflineModelId | null {
    for (const st of this.statuses.values()) {
      if (
        st.state === 'cached_ready' ||
        st.state === 'worker_ready' ||
        st.state === 'loading_worker' ||
        st.state === 'verifying'
      ) {
        return st.modelId;
      }
    }
    return null;
  }

  public isModelReady(modelId: OfflineModelId = this.selectedModelId): boolean {
    const st = this.statuses.get(modelId);
    return Boolean(st && (st.state === 'cached_ready' || st.state === 'worker_ready'));
  }

  public isWorkerInitialized(): boolean {
    return this.isWorkerReady;
  }

  public getLastTranscriptionStatus() {
    return { ...this.lastLocalTranscription };
  }

  public async verifyAndWarmWorker(modelId?: OfflineModelId): Promise<boolean> {
    const target = modelId || this.isAnyModelCachedReady() || this.selectedModelId;
    const st = this.statuses.get(target);
    if (!st || (st.state !== 'cached_ready' && st.state !== 'worker_ready')) {
      return false;
    }
    if (this.isWorkerReady && this.selectedModelId === target) {
      return true;
    }
    return this.downloadAndLoadModel(target, { localFilesOnly: true });
  }

  public async checkStorageQuota(modelId: OfflineModelId = this.selectedModelId): Promise<{
    supported: boolean;
    sufficient: boolean;
    availableMb: number | null;
    requiredMb: number;
  }> {
    const item = OFFLINE_MODEL_CATALOG.find((m) => m.modelId === modelId) || OFFLINE_MODEL_CATALOG[0];
    const requiredMb = Math.round(item.approxSizeMb * 1.4);
    if (typeof navigator === 'undefined' || !navigator.storage?.estimate) {
      return { supported: false, sufficient: true, availableMb: null, requiredMb };
    }
    try {
      const est = await navigator.storage.estimate();
      const quota = est.quota ?? 0;
      const usage = est.usage ?? 0;
      const availableMb = quota > 0 ? Math.max(0, Math.round((quota - usage) / (1024 * 1024))) : null;
      return {
        supported: true,
        sufficient: availableMb === null || availableMb >= requiredMb,
        availableMb,
        requiredMb
      };
    } catch {
      return { supported: false, sufficient: true, availableMb: null, requiredMb };
    }
  }

  /**
   * Verifies Cache Storage actually still retains the model files + persisted metadata.
   */
  public async syncPersistedState(): Promise<void> {
    if (typeof window === 'undefined') return;
    let persistedMap: Record<string, PersistedModelRecord> = {};
    try {
      const raw = window.localStorage?.getItem(MODEL_META_STORAGE_KEY);
      if (raw) persistedMap = JSON.parse(raw);
    } catch {}

    let cacheKeys: string[] = [];
    if (typeof caches !== 'undefined') {
      try {
        const cache = await caches.open(OFFLINE_MODEL_CACHE_KEY);
        const reqs = await cache.keys();
        cacheKeys = reqs.map((r) => r.url);
      } catch {}
    }

    for (const item of OFFLINE_MODEL_CATALOG) {
      const rec = persistedMap[item.modelId];
      const matchingUrls = cacheKeys.filter((u) => u.includes(item.modelId));
      const hasEncoder = matchingUrls.some((u) => u.includes('encoder_model'));
      const hasDecoder = matchingUrls.some((u) => u.includes('decoder_model'));
      const hasOnnxWeight = (hasEncoder && hasDecoder) || matchingUrls.some((u) => u.includes('.onnx'));
      const existing = this.statuses.get(item.modelId)!;

      if (rec && (matchingUrls.length >= 2 || hasOnnxWeight || cacheKeys.length === 0)) {
        // Require real ONNX asset verification when Browser Cache Storage exists
        if (typeof caches === 'undefined' || (hasOnnxWeight && matchingUrls.length >= 2)) {
          existing.state = this.isWorkerReady && this.selectedModelId === item.modelId ? 'worker_ready' : 'cached_ready';
          existing.progressPercent = 100;
          existing.downloadedBytes = rec.cachedBytes || item.approxSizeMb * 1024 * 1024;
          existing.cachedVersion = rec.cachedVersion;
          this.emit(item.modelId);
          continue;
        }
      }
      if (existing.state !== 'downloading' && existing.state !== 'loading_worker') {
        existing.state = 'not_downloaded';
        existing.progressPercent = 0;
        this.emit(item.modelId);
      }
    }
  }

  private persistModelRecord(record: PersistedModelRecord): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      const raw = window.localStorage.getItem(MODEL_META_STORAGE_KEY);
      const map: Record<string, PersistedModelRecord> = raw ? JSON.parse(raw) : {};
      map[record.modelId] = record;
      window.localStorage.setItem(MODEL_META_STORAGE_KEY, JSON.stringify(map));
    } catch {}
  }

  private spawnWorker(): Worker {
    if (this.worker) return this.worker;
    if (typeof Worker === 'undefined') {
      throw new Error('Web Workers are not supported in this environment.');
    }
    const w = new Worker(new URL('../../workers/whisperWorker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (ev: MessageEvent<any>) => {
      const msg = ev.data;
      if (!msg) return;

      if (msg.type === 'debug') {
        console.log('[WhisperWorker]', msg.message);
        return;
      }

      if (msg.type === 'progress' && msg.modelId) {
        const st = this.statuses.get(msg.modelId);
        if (
          st &&
          st.state !== 'cached_ready' &&
          st.state !== 'worker_ready' &&
          st.state !== 'loading_worker' &&
          st.state !== 'verifying'
        ) {
          st.state = 'downloading';
          st.downloadedBytes = msg.loaded || st.downloadedBytes;
          if (msg.total > 0) st.totalBytes = msg.total;
          st.progressPercent = msg.progressPercent ?? st.progressPercent;
          this.emit(msg.modelId);
        }
        return;
      }

      const pending = msg.id ? this.pendingRequests.get(msg.id) : undefined;
      if (!pending) return;

      if (msg.type === 'error') {
        console.error('[OfflineModelManager] Worker error:', msg.error);
        window.clearTimeout(pending.timer);
        this.pendingRequests.delete(msg.id);
        pending.reject(new Error(msg.error || 'Whisper worker error'));
      } else {
        window.clearTimeout(pending.timer);
        this.pendingRequests.delete(msg.id);
        pending.resolve(msg);
      }
    };

    w.onerror = (err) => {
      console.error('[OfflineModelManager] Whisper Web Worker crashed — resetting worker:', err);
      this.terminateWorker('Worker crashed unexpectedly. Will reinitialize cleanly on retry.');
    };

    this.worker = w;
    return w;
  }

  private terminateWorker(reason?: string): void {
    this.isWorkerReady = false;
    for (const [id, pending] of this.pendingRequests.entries()) {
      window.clearTimeout(pending.timer);
      pending.reject(new Error(reason || 'Worker terminated'));
      this.pendingRequests.delete(id);
    }
    if (this.worker) {
      try { this.worker.terminate(); } catch {}
      this.worker = null;
    }
  }

  private sendWorkerCommand(payload: Record<string, unknown>, timeoutMs: number, transfer?: Transferable[]): Promise<any> {
    const w = this.spawnWorker();
    const id = `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    return new Promise((resolve, reject) => {
      const timer = window.setTimeout(() => {
        this.pendingRequests.delete(id);
        reject(new Error('Offline speech worker operation timed out.'));
      }, timeoutMs);
      this.pendingRequests.set(id, { resolve, reject, timer });
      if (transfer && transfer.length > 0) {
        w.postMessage({ id, ...payload }, transfer);
      } else {
        w.postMessage({ id, ...payload });
      }
    });
  }

  /**
   * Explicitly requested by user: checks quota, downloads ONNX files into Cache Storage via Web Worker,
   * verifies cached weights, and marks worker_ready. Never starts silently on page load.
   */
  public async downloadAndLoadModel(
    modelId: OfflineModelId = this.selectedModelId,
    options?: { localFilesOnly?: boolean }
  ): Promise<boolean> {
    if (this.activeLoadPromise) return this.activeLoadPromise;

    this.selectedModelId = modelId;
    const item = OFFLINE_MODEL_CATALOG.find((m) => m.modelId === modelId) || OFFLINE_MODEL_CATALOG[0];
    const st = this.statuses.get(modelId)!;

    this.activeLoadPromise = (async () => {
      try {
        if (!options?.localFilesOnly) {
          const quota = await this.checkStorageQuota(modelId);
          if (!quota.sufficient) {
            st.state = 'error';
            st.errorMessage = `Insufficient browser storage (${quota.availableMb} MB free, ~${quota.requiredMb} MB needed).`;
            this.emit(modelId);
            return false;
          }
        }

        const alreadyCached = st.state === 'cached_ready';
        st.state = alreadyCached ? 'loading_worker' : 'downloading';
        st.errorMessage = undefined;
        this.emit(modelId);

        // Pre-cache local /ort/*.wasm files into SW cache when online so offline Worker initialization never stalls
        if (!options?.localFilesOnly && typeof caches !== 'undefined') {
          try {
            const ortCache = await caches.open(OFFLINE_MODEL_CACHE_KEY);
            await Promise.allSettled([
              ortCache.add('/ort/ort-wasm-simd-threaded.asyncify.mjs'),
              ortCache.add('/ort/ort-wasm-simd-threaded.asyncify.wasm'),
              ortCache.add('/ort/ort-wasm-simd-threaded.jsep.mjs'),
              ortCache.add('/ort/ort-wasm-simd-threaded.jsep.wasm'),
              ortCache.add('/ort/ort-wasm-simd-threaded.mjs'),
              ortCache.add('/ort/ort-wasm-simd-threaded.wasm')
            ]);
          } catch {}
        }

        await this.sendWorkerCommand(
          { type: 'load', modelId, localFilesOnly: Boolean(options?.localFilesOnly) },
          options?.localFilesOnly ? 90000 : 300000
        );

        st.state = 'verifying';
        this.emit(modelId);

        let cachedBytes = item.approxSizeMb * 1024 * 1024;
        let fileCount = 1;
        if (typeof caches !== 'undefined') {
          const cache = await caches.open(OFFLINE_MODEL_CACHE_KEY);
          const keys = await cache.keys();
          const modelKeys = keys.filter((k) => k.url.includes(modelId));
          fileCount = modelKeys.length;
          let sum = 0;
          for (const k of modelKeys.slice(0, 12)) {
            const resp = await cache.match(k);
            const cl = resp?.headers.get('content-length');
            if (cl) sum += Number(cl) || 0;
          }
          if (sum > 0) cachedBytes = sum;
        }

        this.persistModelRecord({
          modelId,
          cachedVersion: 'q8-v1',
          verifiedAt: Date.now(),
          cachedBytes,
          fileCount
        });

        this.isWorkerReady = true;
        st.state = 'worker_ready';
        st.progressPercent = 100;
        st.downloadedBytes = cachedBytes;
        st.cachedVersion = 'q8-v1';
        this.emit(modelId);
        return true;
      } catch (err: any) {
        st.state = 'error';
        st.errorMessage = err?.message || 'Offline model download/load failed.';
        this.emit(modelId);
        return false;
      } finally {
        this.activeLoadPromise = null;
      }
    })();

    return this.activeLoadPromise;
  }

  public cancelDownloadOrLoad(modelId: OfflineModelId = this.selectedModelId): void {
    if (this.worker) {
      try {
        this.worker.postMessage({ id: 'cancel', type: 'cancel' });
      } catch {}
    }
    this.terminateWorker('Cancelled by user');
    const st = this.statuses.get(modelId);
    if (st && st.state !== 'cached_ready') {
      st.state = 'not_downloaded';
      st.progressPercent = 0;
      this.emit(modelId);
    }
  }

  public async deleteModel(modelId: OfflineModelId = this.selectedModelId): Promise<void> {
    this.terminateWorker('Model deleted by user');
    if (typeof caches !== 'undefined') {
      try {
        const cache = await caches.open(OFFLINE_MODEL_CACHE_KEY);
        const keys = await cache.keys();
        await Promise.all(
          keys.filter((k) => k.url.includes(modelId)).map((k) => cache.delete(k))
        );
      } catch {}
    }
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const raw = window.localStorage.getItem(MODEL_META_STORAGE_KEY);
        if (raw) {
          const map = JSON.parse(raw);
          delete map[modelId];
          window.localStorage.setItem(MODEL_META_STORAGE_KEY, JSON.stringify(map));
        }
      } catch {}
    }
    const st = this.statuses.get(modelId);
    if (st) {
      st.state = 'not_downloaded';
      st.progressPercent = 0;
      st.downloadedBytes = 0;
      st.cachedVersion = undefined;
      st.errorMessage = undefined;
      this.emit(modelId);
    }
  }

  public async transcribePcm16k(
    audioPcm16k: Float32Array,
    language: LanguageCode
  ): Promise<{ text: string; latencyMs: number }> {
    const modelId = this.isAnyModelCachedReady() || this.selectedModelId;
    try {
      if (!audioPcm16k || audioPcm16k.length === 0) {
        throw new Error('Captured audio buffer is empty.');
      }
      if (!this.isWorkerReady) {
        const ok = await this.downloadAndLoadModel(modelId, { localFilesOnly: true });
        if (!ok) {
          throw new Error('Offline Whisper model could not load from local cache.');
        }
      }

      const res = await this.sendWorkerCommand(
        { type: 'transcribe', audioPcm16k, language },
        35000,
        [audioPcm16k.buffer]
      );
      const text = String(res?.text || '');
      const latencyMs = Number(res?.latencyMs || 0);
      this.lastLocalTranscription = {
        status: 'working',
        latencyMs,
        timestamp: new Date().toISOString()
      };
      return { text, latencyMs };
    } catch (err: any) {
      this.lastLocalTranscription = {
        status: 'failed',
        timestamp: new Date().toISOString(),
        error: err?.message || 'Worker transcription error'
      };
      throw err;
    }
  }
}

export const offlineModelManager = new OfflineModelManager();
if (typeof window !== 'undefined') {
  (window as any).__KISAN_OFFLINE_MODEL_MGR__ = offlineModelManager;
}
