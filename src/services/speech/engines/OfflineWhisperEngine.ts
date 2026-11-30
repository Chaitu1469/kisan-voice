import { LanguageCode, MasterConversationState, SpeechEngineId } from '../../../types';
import { offlineModelManager } from '../offlineModelManager';
import { SpeechEngine, SpeechEngineCallbacks } from './types';

const TARGET_SAMPLE_RATE = 16000;
const MAX_UTTERANCE_SAMPLES = TARGET_SAMPLE_RATE * 18; // Bounded 18s buffer (~115 KB Float32Array)

/**
 * OfflineWhisperEngine:
 * Performs genuine local, airplane-mode-capable multilingual speech recognition (en/te/hi)
 * inside a background Web Worker using downloaded quantized Whisper ONNX weights.
 *
 * Architecture honesty note: Inference runs over VAD-segmented speech buffers (plus optional
 * chunked window snapshots) inside the Worker — never blocks the React main thread and
 * never hallucinates offline transcripts when the model is not downloaded.
 */
export class OfflineWhisperEngine implements SpeechEngine {
  public readonly id: SpeechEngineId = 'offline_whisper';
  public readonly displayName = 'Offline Local Whisper ONNX Worker';
  public readonly isOfflineCapable = true;

  private activeLanguage: LanguageCode = 'en';
  private callbacks: SpeechEngineCallbacks | null = null;
  private isSessionActive = false;
  private isPaused = false;
  private currentState: MasterConversationState = 'IDLE';

  private sampleChunks: Float32Array[] = [];
  private preRollChunks: Float32Array[] = [];
  private preRollSamples = 0;
  private totalSamples = 0;
  private speechStartedAt = 0;
  private hasSpeechEnergy = false;
  private silenceTimer: number | null = null;
  private isTranscribing = false;

  public isSupported(): boolean {
    return typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined';
  }

  public setLanguage(language: LanguageCode): void {
    this.activeLanguage = language;
  }

  public setState(state: MasterConversationState): void {
    this.currentState = state;
    if (state === 'FINALIZING_TRANSCRIPT') {
      // Stop accepting new VAD frames while worker inference finishes, without canceling the active turn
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
    this.resetAudioBuffer();

    if (!offlineModelManager.isAnyModelCachedReady()) {
      callbacks.onError(
        'Offline Whisper model has not been downloaded yet. Download it in Voice Readiness or type your message.',
        true
      );
      return;
    }

    callbacks.onStateChange('listening');
  }

  /**
   * Feeds real 16kHz PCM audio captured by AudioManager into the bounded VAD buffer.
   */
  public pushPcm16kChunk(pcm16k: Float32Array, rms: number): void {
    if (!this.isSessionActive || this.isPaused || this.isTranscribing) return;
    if (!offlineModelManager.isAnyModelCachedReady()) return;

    const isVoiceFrame = rms > 0.010;
    if (isVoiceFrame) {
      if (!this.hasSpeechEnergy) {
        this.hasSpeechEnergy = true;
        this.speechStartedAt = Date.now();
        // Prepend bounded ~450ms pre-roll audio so initial consonants ("I", "My", "Chilli") are never clipped
        for (const pre of this.preRollChunks) {
          this.sampleChunks.push(pre);
          this.totalSamples += pre.length;
        }
        this.preRollChunks = [];
        this.preRollSamples = 0;
        console.log(`[OfflineWhisper] Voice activity detected (rms=${rms.toFixed(3)}), buffering 16kHz PCM...`);
        this.callbacks?.onStateChange('transcribing');
        this.callbacks?.onTranscriptUpdate('Listening offline speech chunk...', '');
      }
      if (this.silenceTimer) {
        window.clearTimeout(this.silenceTimer);
        this.silenceTimer = null;
      }
    }

    if (!this.hasSpeechEnergy) {
      this.preRollChunks.push(pcm16k);
      this.preRollSamples += pcm16k.length;
      while (this.preRollSamples > TARGET_SAMPLE_RATE * 0.45 && this.preRollChunks.length > 0) {
        const dropped = this.preRollChunks.shift()!;
        this.preRollSamples -= dropped.length;
      }
      return;
    }

    // Store bounded rolling PCM while speech is active or right before silence threshold triggers
    if (this.totalSamples + pcm16k.length <= MAX_UTTERANCE_SAMPLES) {
      this.sampleChunks.push(pcm16k);
      this.totalSamples += pcm16k.length;
    } else {
      // Reached max utterance cap (18s): finalize cleanly instead of infinite growth
      this.finalizeTurn();
      return;
    }

    if (!isVoiceFrame && !this.silenceTimer) {
      this.silenceTimer = window.setTimeout(() => {
        this.finalizeTurn();
      }, 1350);
    }
  }

  public async finalizeTurn(): Promise<void> {
    if (this.silenceTimer) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
    if (!this.hasSpeechEnergy || this.totalSamples < TARGET_SAMPLE_RATE * 0.45 || this.isTranscribing) {
      this.resetAudioBuffer();
      return;
    }

    const durationMs = Date.now() - this.speechStartedAt;
    const merged = new Float32Array(this.totalSamples);
    let offset = 0;
    for (const chunk of this.sampleChunks) {
      merged.set(chunk, offset);
      offset += chunk.length;
    }
    this.resetAudioBuffer();

    this.isTranscribing = true;
    this.callbacks?.onFinalizingTranscript?.();
    this.callbacks?.onTranscriptUpdate('Transcribing locally on device...', '');

    try {
      console.log(`[OfflineWhisper] Sending ${merged.length} PCM samples (${durationMs}ms) to Worker for ${this.activeLanguage} transcription...`);
      const { text, latencyMs } = await offlineModelManager.transcribePcm16k(merged, this.activeLanguage);
      console.log(`[OfflineWhisper] Worker returned (${latencyMs}ms): "${text}"`);
      if (!this.isSessionActive || (this.isPaused && this.currentState !== 'FINALIZING_TRANSCRIPT')) return;
      this.callbacks?.onTranscriptUpdate('', '');

      if (!text) {
        this.callbacks?.onStateChange('listening');
        return;
      }

      this.callbacks?.onTurnComplete({
        transcript: text,
        isFinal: true,
        engineId: this.id,
        language: this.activeLanguage,
        latencyMs,
        audioDurationMs: durationMs,
        audioBytes: merged.byteLength,
        audioFormat: 'pcm-float32-16khz'
      });
    } catch (err: any) {
      this.callbacks?.onTranscriptUpdate('', '');
      this.callbacks?.onError(`Offline Whisper transcription error: ${err?.message || 'worker failure'}`, false);
    } finally {
      this.isTranscribing = false;
    }
  }

  private resetAudioBuffer(): void {
    this.sampleChunks = [];
    this.preRollChunks = [];
    this.preRollSamples = 0;
    this.totalSamples = 0;
    this.hasSpeechEnergy = false;
    this.speechStartedAt = 0;
  }

  public pauseRecognition(_reason?: string): void {
    this.isPaused = true;
    if (this.silenceTimer) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
    this.resetAudioBuffer();
    this.callbacks?.onStateChange('idle');
  }

  public resumeRecognition(_reason?: string): void {
    if (!this.isSessionActive) return;
    this.isPaused = false;
    this.currentState = 'LISTENING';
    this.resetAudioBuffer();
    this.callbacks?.onStateChange('listening');
  }

  public stop(): void {
    this.isSessionActive = false;
    this.pauseRecognition('stopped');
  }
}
