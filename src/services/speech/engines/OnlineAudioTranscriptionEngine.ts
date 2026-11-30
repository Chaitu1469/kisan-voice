import { LanguageCode, MasterConversationState, SpeechEngineId } from '../../../types';
import { AudioManager } from '../../audio/audioManager';
import { SpeechEngine, SpeechEngineCallbacks } from './types';

/**
 * OnlineAudioTranscriptionEngine:
 * Uses real getUserMedia + AudioContext RMS silence/VAD + MediaRecorder bounded segments
 * and transmits captured audio to POST /api/transcribe when a server STT key is configured.
 * Never fabricates transcripts if /api/transcribe returns 503 KEY_NOT_SET.
 */
export class OnlineAudioTranscriptionEngine implements SpeechEngine {
  public readonly id: SpeechEngineId = 'online_server_stt';
  public readonly displayName = 'Server Audio Transcription (MediaRecorder + /api/transcribe)';
  public readonly isOfflineCapable = false;

  private audioManager: AudioManager;
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private activeLanguage: LanguageCode = 'en';
  private callbacks: SpeechEngineCallbacks | null = null;
  private currentState: MasterConversationState = 'IDLE';
  private isSessionActive = false;
  private isPaused = false;
  private isRecordingSegment = false;
  private silenceTimer: number | null = null;
  private maxSegmentTimer: number | null = null;
  private activeAbortController: AbortController | null = null;
  private segmentStartTime = 0;
  private selectedMimeType = '';

  constructor(audioManager: AudioManager) {
    this.audioManager = audioManager;
  }

  public isSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof MediaRecorder !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia)
    );
  }

  public setLanguage(language: LanguageCode): void {
    this.activeLanguage = language;
  }

  public setState(state: MasterConversationState): void {
    this.currentState = state;
    if (state === 'FINALIZING_TRANSCRIPT') {
      // Allow MediaRecorder onstop + /api/transcribe upload to finish without aborting in-flight request
      this.isPaused = true;
      return;
    }
    const isListening =
      state === 'LISTENING' ||
      state === 'SPEECH_DETECTED' ||
      state === 'WAITING_FOR_CONFIRMATION' ||
      state === 'WAITING_FOR_CLARIFICATION';
    if (!isListening) {
      this.pauseRecognition(`state_${state.toLowerCase()}`);
    } else {
      this.isPaused = false;
    }
  }

  public start(language: LanguageCode, callbacks: SpeechEngineCallbacks): void {
    this.activeLanguage = language;
    this.callbacks = callbacks;
    this.isSessionActive = true;
    this.isPaused = false;
    this.currentState = 'LISTENING';
    const supported = AudioManager.getSupportedMimeTypes();
    this.selectedMimeType = supported[0] || '';
    this.beginSegmentRecording();
  }

  public onAudioEnergyLevel(level: number): void {
    if (!this.isSessionActive || this.isPaused) return;
    if (level > 12) {
      if (this.silenceTimer) {
        window.clearTimeout(this.silenceTimer);
        this.silenceTimer = null;
      }
      if (!this.isRecordingSegment) {
        this.beginSegmentRecording();
      }
      this.callbacks?.onStateChange('transcribing');
      this.silenceTimer = window.setTimeout(() => {
        this.flushSegmentToServer();
      }, 1500);
    }
  }

  private beginSegmentRecording(): void {
    if (!this.isSessionActive || this.isPaused || this.isRecordingSegment) return;
    const stream = this.audioManager.getStream();
    if (!stream || stream.getAudioTracks().every((t) => t.readyState !== 'live')) return;

    try {
      this.chunks = [];
      const opts = this.selectedMimeType ? { mimeType: this.selectedMimeType } : undefined;
      const rec = new MediaRecorder(stream, opts);
      this.selectedMimeType = rec.mimeType || this.selectedMimeType || 'audio/webm';
      this.segmentStartTime = Date.now();
      this.isRecordingSegment = true;

      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0 && this.chunks.length < 60) {
          this.chunks.push(ev.data);
        }
      };

      rec.onstop = () => {
        this.isRecordingSegment = false;
        const captured = this.chunks.splice(0);
        if (!this.isSessionActive || this.isPaused || captured.length === 0) return;
        const durationMs = Date.now() - this.segmentStartTime;
        if (durationMs < 400) return;
        const blob = new Blob(captured, { type: this.selectedMimeType });
        if (blob.size < 400) return;
        this.uploadAudioForTranscription(blob, durationMs);
      };

      rec.start(250);
      this.recorder = rec;
      this.callbacks?.onStateChange('listening');

      // Hard bound: cap recording segments at 20s so memory never grows unbounded
      this.maxSegmentTimer = window.setTimeout(() => {
        this.flushSegmentToServer();
      }, 20000);
    } catch (err: any) {
      this.isRecordingSegment = false;
      this.callbacks?.onError(`MediaRecorder could not start: ${err?.message || 'unsupported'}`, false);
    }
  }

  public finalizeTurn(): void {
    this.flushSegmentToServer();
  }

  private flushSegmentToServer(): void {
    if (this.silenceTimer) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
    if (this.maxSegmentTimer) {
      window.clearTimeout(this.maxSegmentTimer);
      this.maxSegmentTimer = null;
    }
    if (this.recorder && this.recorder.state === 'recording') {
      this.callbacks?.onFinalizingTranscript?.();
      try {
        this.recorder.stop();
      } catch {}
    }
  }

  private async uploadAudioForTranscription(blob: Blob, durationMs: number): Promise<void> {
    if (this.activeAbortController) {
      try { this.activeAbortController.abort(); } catch {}
    }
    const controller = new AbortController();
    this.activeAbortController = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);
    const t0 = performance.now();

    try {
      const arr = new Uint8Array(await blob.arrayBuffer());
      let bin = '';
      for (let i = 0; i < arr.length; i += 8192) {
        bin += String.fromCharCode(...arr.subarray(i, i + 8192));
      }
      const audioBase64 = btoa(bin);

      const res = await fetch('/api/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64,
          mimeType: blob.type || this.selectedMimeType,
          language: this.activeLanguage
        }),
        signal: controller.signal
      });
      window.clearTimeout(timeoutId);

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.available) {
        const msg =
          data?.reason === 'KEY_NOT_SET'
            ? 'Server transcription API key is not configured (KEY_NOT_SET). Switch to Browser Speech or use text input.'
            : data?.message || `Online transcription failed (HTTP ${res.status}).`;
        this.callbacks?.onError(msg, false);
        return;
      }

      const transcript = String(data.transcript || '').trim();
      if (!transcript) {
        this.callbacks?.onError('No speech recognized in recorded audio clip. Please try again.', false);
        return;
      }

      this.callbacks?.onTurnComplete({
        transcript,
        isFinal: true,
        engineId: this.id,
        language: this.activeLanguage,
        latencyMs: Math.round(performance.now() - t0),
        audioDurationMs: durationMs,
        audioBytes: blob.size,
        audioFormat: blob.type || this.selectedMimeType
      });
    } catch (err: any) {
      window.clearTimeout(timeoutId);
      if (err?.name !== 'AbortError') {
        this.callbacks?.onError(`Online audio upload error: ${err?.message || 'network'}`, false);
      }
    } finally {
      if (this.activeAbortController === controller) {
        this.activeAbortController = null;
      }
    }
  }

  public pauseRecognition(_reason?: string): void {
    this.isPaused = true;
    if (this.silenceTimer) { window.clearTimeout(this.silenceTimer); this.silenceTimer = null; }
    if (this.maxSegmentTimer) { window.clearTimeout(this.maxSegmentTimer); this.maxSegmentTimer = null; }
    if (this.activeAbortController) {
      try { this.activeAbortController.abort(); } catch {}
      this.activeAbortController = null;
    }
    if (this.recorder && this.recorder.state === 'recording') {
      try { this.recorder.stop(); } catch {}
    }
    this.chunks = [];
    this.callbacks?.onStateChange('idle');
  }

  public resumeRecognition(_reason?: string): void {
    if (!this.isSessionActive) return;
    this.isPaused = false;
    this.currentState = 'LISTENING';
    this.beginSegmentRecording();
  }

  public stop(): void {
    this.isSessionActive = false;
    this.pauseRecognition('stopped');
    this.recorder = null;
  }
}
