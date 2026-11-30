import {
  AudioState,
  CapabilityReport,
  ConversationState,
  LanguageCode,
  MasterConversationState,
  SpeechEngineId
} from '../../types';
import { AudioManager } from '../audio/audioManager';
import { micLockManager } from '../audio/micLockManager';
import { SpeechRecognitionService } from '../speech/speechRecognitionService';
import { OnlineAudioTranscriptionEngine } from '../speech/engines/OnlineAudioTranscriptionEngine';
import { OfflineWhisperEngine } from '../speech/engines/OfflineWhisperEngine';
import { offlineModelManager } from '../speech/offlineModelManager';
import { capabilityDetectionService } from '../speech/capabilityDetectionService';
import { speechEngineSelector } from '../speech/speechEngineSelector';
import { SpeechSynthesisService } from '../tts/speechSynthesisService';
import { connectivityService } from '../connectivity/connectivityService';
import { voiceStateMachine } from './voiceStateMachine';

export interface VoiceManagerCallbacks {
  onAudioStateChange: (state: AudioState) => void;
  onTranscriptUpdate: (interim: string, finalSoFar: string) => void;
  onTurnFinalized: (text: string) => Promise<void>;
}

/**
 * VoiceConversationManager:
 * Unified Real-Time Online + Offline Half-Duplex Voice Orchestrator.
 * Coordinates:
 *  - Multi-engine ASR selection (BrowserSpeechEngine / OnlineAudioTranscriptionEngine / OfflineWhisperEngine / Text fallback)
 *  - Android Chrome single-capture permission probe & audio focus management
 *  - Cross-tab MicLockManager & visibility suspension recovery
 *  - Half-duplex TTS playback with barge-in interruption, speed control & watchdog recovery
 */
export class VoiceConversationManager {
  public audioManager: AudioManager;
  public speechRecognition: SpeechRecognitionService;
  public onlineAudioEngine: OnlineAudioTranscriptionEngine;
  public offlineWhisperEngine: OfflineWhisperEngine;
  public speechSynthesis: SpeechSynthesisService;

  private masterState: MasterConversationState = 'IDLE';
  private isSessionActive: boolean = false;
  private isInitializingSession: boolean = false;
  private isProcessingTurn: boolean = false;
  private isMuted: boolean = false;
  private currentLanguage: LanguageCode = 'en';
  private preferredEngine: SpeechEngineId | 'auto' = 'auto';
  private activeEngineId: SpeechEngineId = 'text_only';
  private failedEngines: Set<SpeechEngineId> = new Set();
  private serverSttConfigured: boolean = false;

  private settlingTimer: number | null = null;
  private vadDecayTimer: number | null = null;
  private micLockUnsub: (() => void) | null = null;
  private voicesUnsub: (() => void) | null = null;
  private modelUnsub: (() => void) | null = null;
  private visibilityHandler: (() => void) | null = null;
  private callbacks: VoiceManagerCallbacks;

  private currentAudioState: AudioState = {
    masterState: 'IDLE',
    isListening: false,
    isSpeaking: false,
    isProcessing: false,
    isMuted: false,
    speechDetected: false,
    stateLabel: 'idle',
    errorMessage: null,
    audioLevel: 0,
    audioBands: undefined,
    speechRate: 0.95,
    activeSpeechEngine: 'browser_web_speech',
    preferredSpeechEngine: 'auto',
    offlineModelReady: false,
    voiceInputAvailable: true,
    voiceOutputAvailable: true,
    sttStatusMessage: null,
    ttsStatusMessage: null,
    ttsStatus: 'Online TTS available',
    micLockConflict: false
  };

  constructor(callbacks: VoiceManagerCallbacks, initialLang: LanguageCode = 'en') {
    this.callbacks = callbacks;
    this.currentLanguage = initialLang;
    this.audioManager = new AudioManager();
    this.speechRecognition = new SpeechRecognitionService();
    this.onlineAudioEngine = new OnlineAudioTranscriptionEngine(this.audioManager);
    this.offlineWhisperEngine = new OfflineWhisperEngine();
    this.speechSynthesis = new SpeechSynthesisService();

    this.voicesUnsub = this.speechSynthesis.onVoicesLoaded(() => {
      this.updateCapabilitiesStatus();
    });

    this.modelUnsub = offlineModelManager.subscribe(() => {
      this.updateCapabilitiesStatus();
    });

    this.speechSynthesis.setStatusListener((ttsStatus) => {
      const isFailureOrUnavailable =
        ttsStatus === 'TTS provider unavailable' ||
        ttsStatus === 'Offline voice unavailable' ||
        ttsStatus === 'Speech failed';
      this.patchAudioState({
        ttsStatus,
        ttsStatusMessage: isFailureOrUnavailable ? ttsStatus : null
      });
    });

    this.micLockUnsub = micLockManager.onExternalLock(() => {
      if (this.isSessionActive) {
        this.pauseAllSpeechEngines('external_tab_lock');
        this.audioManager.stop();
        this.patchAudioState({
          voiceInputAvailable: false,
          micLockConflict: true,
          audioBands: undefined,
          sttStatusMessage: 'Microphone taken over by another Kisan Voice tab. Use text input here.'
        });
      }
    });

    if (typeof document !== 'undefined') {
      this.visibilityHandler = () => {
        if (!this.isSessionActive) return;
        if (document.visibilityState === 'hidden') {
          this.pauseAllSpeechEngines('tab_hidden');
        } else if (
          document.visibilityState === 'visible' &&
          !this.isMuted &&
          !this.currentAudioState.micLockConflict &&
          this.activeEngineId !== 'text_only' &&
          (this.masterState === 'LISTENING' ||
            this.masterState === 'WAITING_FOR_CONFIRMATION' ||
            this.masterState === 'WAITING_FOR_CLARIFICATION')
        ) {
          this.resumeActiveSpeechEngine('tab_visible');
        }
      };
      document.addEventListener('visibilitychange', this.visibilityHandler);
    }

    if (typeof fetch === 'function' && typeof window !== 'undefined') {
      const controller = new AbortController();
      const sttTimer = window.setTimeout(() => controller.abort(), 4500);
      fetch('/api/stt/status', { cache: 'no-store', signal: controller.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d && typeof d.serverSttConfigured === 'boolean') {
            this.serverSttConfigured = d.serverSttConfigured;
            this.updateCapabilitiesStatus();
          }
        })
        .catch(() => {})
        .finally(() => window.clearTimeout(sttTimer));
    }
  }

  public getMasterState(): MasterConversationState {
    return this.masterState;
  }

  public getAudioState(): AudioState {
    return { ...this.currentAudioState };
  }

  public isActive(): boolean {
    return this.isSessionActive;
  }

  public unlockAudioSync(): void {
    this.audioManager.unlockSync();
    this.speechSynthesis.unlockAudioSync();
  }

  public setSpeechRate(rate: number): number {
    const updated = this.speechSynthesis.setSpeechRate(rate);
    this.patchAudioState({ speechRate: updated });
    return updated;
  }

  public adjustSpeechRate(delta: number): number {
    return this.setSpeechRate(this.speechSynthesis.getSpeechRate() + delta);
  }

  public runMicrophoneSelfTest() {
    return this.audioManager.runCaptureSelfTest();
  }

  public async probeCapabilities(): Promise<CapabilityReport> {
    const conn = connectivityService.getState();
    return capabilityDetectionService.probeAllCapabilities(this.currentLanguage, {
      internetReachable: conn.internetReachable,
      backendReachable: conn.apiServerReachable,
      onlineSttConfigured: this.serverSttConfigured,
      onlineTtsAvailable: conn.isOnline && this.speechSynthesis.isOnlineTtsAvailable()
    });
  }

  public getPreferredSpeechEngine(): SpeechEngineId | 'auto' {
    return this.preferredEngine;
  }

  public async setPreferredSpeechEngine(engine: SpeechEngineId | 'auto'): Promise<void> {
    this.preferredEngine = engine;
    this.failedEngines.clear();
    this.patchAudioState({ preferredSpeechEngine: engine });
    if (this.isSessionActive) {
      const lang = this.currentLanguage;
      this.endSession();
      await this.startSession(lang);
    } else {
      this.updateCapabilitiesStatus();
    }
  }

  public setLanguage(lang: LanguageCode): void {
    const changed = this.currentLanguage !== lang;
    this.currentLanguage = lang;
    if (changed && this.speechSynthesis.isSpeaking()) {
      this.speechSynthesis.cancel();
    }
    this.speechRecognition.setLanguage(lang);
    this.onlineAudioEngine.setLanguage(lang);
    this.offlineWhisperEngine.setLanguage(lang);
    this.updateCapabilitiesStatus();
  }

  public updateCapabilitiesStatus(): void {
    const conn = connectivityService.getState();
    if (conn.isOnline) {
      this.speechSynthesis.resetOnlineCircuit();
    }
    const isSecure = typeof window === 'undefined' ? true : window.isSecureContext !== false;
    const decision = speechEngineSelector.selectEngine({
      preferredEngine: this.preferredEngine,
      isOnline: conn.isOnline,
      isSecureContext: isSecure,
      browserWebSpeechSupported: this.speechRecognition.isSupported(),
      serverSttConfigured: this.serverSttConfigured,
      mediaRecorderSupported: this.onlineAudioEngine.isSupported(),
      language: this.currentLanguage,
      failedEngines: this.failedEngines
    });

    const prevEngineId = this.activeEngineId;
    const sttSupported = decision.engineId !== 'text_only';
    const ttsSupported = this.speechSynthesis.isLanguageSpeakable(this.currentLanguage, conn.isOnline);
    const ttsStatus = this.speechSynthesis.computeCapabilityStatus(this.currentLanguage, conn.isOnline);

    let ttsMsg: string | null = null;
    if (!ttsSupported) {
      ttsMsg = conn.isOnline
        ? 'TTS provider unavailable. Text responses work normally.'
        : 'Offline voice unavailable for this language. Text responses work normally.';
    }

    this.patchAudioState({
      activeSpeechEngine: decision.engineId,
      preferredSpeechEngine: this.preferredEngine,
      offlineModelReady: decision.isOfflineReady,
      voiceInputAvailable: this.currentAudioState.micLockConflict ? false : sttSupported,
      voiceOutputAvailable: ttsSupported,
      sttStatusMessage:
        this.currentAudioState.micLockConflict
          ? this.currentAudioState.sttStatusMessage
          : decision.engineId === 'text_only' || !conn.isOnline
          ? decision.reasonMessage
          : null,
      ttsStatus,
      ttsStatusMessage: ttsMsg
    });

    // Dynamic online <-> offline engine handoff during an active session (zero data loss; skipped while initializing or capturing/transcribing a turn)
    if (
      this.isSessionActive &&
      !this.isInitializingSession &&
      !this.isProcessingTurn &&
      !this.speechSynthesis.isSpeaking() &&
      this.masterState !== 'SPEECH_DETECTED' &&
      this.masterState !== 'FINALIZING_TRANSCRIPT'
    ) {
      if (!conn.isOnline) {
        if (decision.engineId === 'offline_whisper' && prevEngineId !== 'offline_whisper') {
          this.switchEngineMidSession('offline_whisper');
        } else if (decision.engineId === 'text_only' && this.masterState !== 'OFFLINE' && this.masterState !== 'ERROR') {
          this.pauseAllSpeechEngines('connectivity_offline_no_model');
          this.activeEngineId = 'text_only';
          this.transitionState('OFFLINE', 'internet_disconnected');
        }
      } else if (conn.isOnline && (this.masterState === 'OFFLINE' || prevEngineId !== decision.engineId)) {
        if (decision.engineId !== 'text_only' && prevEngineId !== decision.engineId) {
          this.switchEngineMidSession(decision.engineId);
        } else if (this.masterState === 'OFFLINE') {
          this.transitionState('LISTENING', 'internet_restored');
          if (!this.isMuted && this.activeEngineId !== 'text_only') {
            this.resumeActiveSpeechEngine('internet_restored');
          }
        }
      }
    }
  }

  private async switchEngineMidSession(targetEngine: SpeechEngineId): Promise<void> {
    this.pauseAllSpeechEngines('engine_switch');
    this.audioManager.stop();
    this.activeEngineId = targetEngine;
    await this.initializeEnginePipeline(targetEngine, this.currentLanguage);
    if (this.masterState !== 'ERROR') {
      this.transitionState('LISTENING', `switched_to_${targetEngine}`);
    }
  }

  private patchAudioState(patch: Partial<AudioState>): void {
    this.currentAudioState = { ...this.currentAudioState, ...patch };
    this.callbacks.onAudioStateChange(this.currentAudioState);
  }

  private pauseAllSpeechEngines(reason: string): void {
    this.speechRecognition.pauseRecognition(reason);
    this.onlineAudioEngine.pauseRecognition(reason);
    this.offlineWhisperEngine.pauseRecognition(reason);
  }

  private resumeActiveSpeechEngine(reason: string): void {
    if (this.activeEngineId === 'browser_web_speech') {
      this.speechRecognition.resumeRecognition(reason);
    } else if (this.activeEngineId === 'online_server_stt') {
      this.onlineAudioEngine.resumeRecognition(reason);
    } else if (this.activeEngineId === 'offline_whisper') {
      this.offlineWhisperEngine.resumeRecognition(reason);
    }
  }

  private setActiveSpeechEngineState(nextState: MasterConversationState): void {
    if (this.activeEngineId === 'browser_web_speech') {
      this.speechRecognition.setState(nextState);
    } else if (this.activeEngineId === 'online_server_stt') {
      this.onlineAudioEngine.setState(nextState);
    } else if (this.activeEngineId === 'offline_whisper') {
      this.offlineWhisperEngine.setState(nextState);
    } else {
      this.speechRecognition.setState(nextState);
    }
  }

  public transitionState(nextState: MasterConversationState, reason: string = ''): void {
    const prev = this.masterState;
    this.masterState = nextState;
    console.log(`[VoiceConversationManager] STATE: ${prev} -> ${nextState} | Reason: "${reason}"`);

    voiceStateMachine.transition(nextState, reason);
    this.setActiveSpeechEngineState(nextState);

    let label: ConversationState = 'idle';
    if (nextState === 'AUDIO_INITIALIZATION' || nextState === 'INITIALIZING_AUDIO') label = 'initializing';
    else if (nextState === 'LISTENING') label = 'listening';
    else if (nextState === 'SPEECH_DETECTED') label = 'speech_detected';
    else if (nextState === 'FINALIZING_TRANSCRIPT') label = 'transcribing';
    else if (nextState === 'PROCESSING') label = 'processing';
    else if (nextState === 'UNDERSTANDING') label = 'understanding';
    else if (nextState === 'EXECUTING') label = 'executing';
    else if (nextState === 'SPEAKING') label = 'speaking';
    else if (nextState === 'AUDIO_SETTLING') label = 'audio_settling';
    else if (nextState === 'WAITING_FOR_CONFIRMATION') label = 'waiting_for_confirmation';
    else if (nextState === 'WAITING_FOR_CLARIFICATION') label = 'waiting_for_clarification';
    else if (nextState === 'OFFLINE') label = 'offline_listening';
    else if (nextState === 'SYNCING') label = 'synchronizing';
    else if (nextState === 'INTERRUPTED') label = 'interrupted';
    else if (nextState === 'ERROR') label = 'error';

    const isListening =
      nextState === 'LISTENING' ||
      nextState === 'SPEECH_DETECTED' ||
      nextState === 'WAITING_FOR_CONFIRMATION' ||
      nextState === 'WAITING_FOR_CLARIFICATION';

    this.patchAudioState({
      masterState: nextState,
      isListening,
      isSpeaking: nextState === 'SPEAKING',
      isProcessing:
        nextState === 'PROCESSING' ||
        nextState === 'UNDERSTANDING' ||
        nextState === 'EXECUTING',
      stateLabel: this.isMuted ? 'muted' : label,
      errorMessage: nextState === 'ERROR' ? this.currentAudioState.errorMessage : null
    });
  }

  public async startSession(language: LanguageCode): Promise<void> {
    this.currentLanguage = language;
    this.isSessionActive = true;
    this.isInitializingSession = true;
    this.isMuted = false;
    this.unlockAudioSync();
    this.transitionState('INITIALIZING_AUDIO', 'user_started_session');

    try {
      await this.speechSynthesis.unlockAudio();
      await offlineModelManager.syncPersistedState().catch(() => {});

      const isSecure = typeof window === 'undefined' ? true : window.isSecureContext !== false;
      if (!isSecure) {
        this.activeEngineId = 'text_only';
        this.isInitializingSession = false;
        this.updateCapabilitiesStatus();
        this.patchAudioState({
          voiceInputAvailable: false,
          activeSpeechEngine: 'text_only',
          errorMessage: 'Browser microphone capture requires HTTPS or localhost. Text input remains active.'
        });
        this.transitionState(connectivityService.getState().isOnline ? 'LISTENING' : 'OFFLINE', 'insecure_context_text_mode');
        return;
      }

      // Multi-tab microphone coordination lock
      const lockResult = micLockManager.acquireLock();
      if (!lockResult.acquired) {
        this.activeEngineId = 'text_only';
        this.isInitializingSession = false;
        this.updateCapabilitiesStatus();
        this.patchAudioState({
          voiceInputAvailable: false,
          micLockConflict: true,
          activeSpeechEngine: 'text_only',
          sttStatusMessage: 'Microphone is already active in another Kisan Voice browser tab. End that session or use text input here.'
        });
        this.transitionState(connectivityService.getState().isOnline ? 'LISTENING' : 'OFFLINE', 'mic_held_by_other_tab');
        return;
      }
      this.patchAudioState({ micLockConflict: false, errorMessage: null });

      const conn = connectivityService.getState();
      const decision = speechEngineSelector.selectEngine({
        preferredEngine: this.preferredEngine,
        isOnline: conn.isOnline,
        isSecureContext: isSecure,
        browserWebSpeechSupported: this.speechRecognition.isSupported(),
        serverSttConfigured: this.serverSttConfigured,
        mediaRecorderSupported: this.onlineAudioEngine.isSupported(),
        language,
        failedEngines: this.failedEngines
      });

      this.activeEngineId = decision.engineId;
      this.patchAudioState({
        activeSpeechEngine: decision.engineId,
        offlineModelReady: decision.isOfflineReady
      });

      const micGranted = await this.initializeEnginePipeline(decision.engineId, language);
      this.isInitializingSession = false;
      this.updateCapabilitiesStatus();

      if (!micGranted && decision.engineId !== 'text_only') {
        micLockManager.releaseLock();
        this.transitionState('ERROR', 'mic_permission_or_device_failed');
        return;
      }

      if (decision.engineId === 'offline_whisper') {
        this.transitionState('LISTENING', 'offline_whisper_ready');
        if (!offlineModelManager.isWorkerInitialized()) {
          this.patchAudioState({ sttStatusMessage: 'Warming cached offline Whisper worker...' });
          void offlineModelManager.verifyAndWarmWorker().then((warmed) => {
            if (!this.isSessionActive || this.activeEngineId !== 'offline_whisper') return;
            if (!warmed) {
              this.failedEngines.add('offline_whisper');
              this.pauseAllSpeechEngines('offline_worker_init_failed');
              this.audioManager.stop();
              this.activeEngineId = 'text_only';
              this.patchAudioState({
                activeSpeechEngine: 'text_only',
                voiceInputAvailable: false,
                sttStatusMessage: 'Offline Whisper worker failed to initialize from cache. Use text input below.'
              });
            } else {
              this.updateCapabilitiesStatus();
            }
          });
        }
      } else if (conn.isOnline) {
        this.transitionState('LISTENING', 'audio_pipeline_ready');
      } else {
        this.transitionState('OFFLINE', 'started_offline_local_mode');
      }
    } finally {
      this.isInitializingSession = false;
    }
  }

  private async initializeEnginePipeline(engineId: SpeechEngineId, language: LanguageCode): Promise<boolean> {
    if (engineId === 'text_only') {
      return true;
    }

    const isMobileBrowser =
      typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const hasGetUserMedia = typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);

    const commonCallbacks = {
      onTranscriptUpdate: (interim: string, finalSoFar: string) => {
        const st = this.masterState;
        if (
          st === 'LISTENING' ||
          st === 'SPEECH_DETECTED' ||
          st === 'WAITING_FOR_CONFIRMATION' ||
          st === 'WAITING_FOR_CLARIFICATION'
        ) {
          this.callbacks.onTranscriptUpdate(interim, finalSoFar);
        }
      },
      onFinalizingTranscript: () => {
        if (this.vadDecayTimer) {
          window.clearTimeout(this.vadDecayTimer);
          this.vadDecayTimer = null;
        }
        if (this.masterState === 'SPEECH_DETECTED' || this.masterState === 'LISTENING') {
          this.transitionState('FINALIZING_TRANSCRIPT', 'silence_threshold_reached');
        }
      },
      onError: (errMsg: string, isFatal: boolean) => {
        capabilityDetectionService.recordDiagnosticEvent({
          event: 'stt_error',
          permissionState: isFatal ? 'denied_or_error' : 'granted',
          engineId,
          failureReason: errMsg
        });
        if (isFatal) {
          this.audioManager.stop();
          micLockManager.releaseLock();
          this.patchAudioState({ errorMessage: errMsg, voiceInputAvailable: false, audioBands: undefined });
          this.transitionState('ERROR', `stt_fatal: ${errMsg}`);
        } else {
          const shouldFallbackEngine =
            engineId === 'browser_web_speech' &&
            /requires internet|network|not natively supported|capture issue/i.test(errMsg);
          if (shouldFallbackEngine && this.isSessionActive && !this.isProcessingTurn) {
            this.failedEngines.add(engineId);
            const conn = connectivityService.getState();
            const nextDecision = speechEngineSelector.selectEngine({
              preferredEngine: this.preferredEngine,
              isOnline: conn.isOnline,
              isSecureContext: typeof window === 'undefined' ? true : window.isSecureContext !== false,
              browserWebSpeechSupported: this.speechRecognition.isSupported(),
              serverSttConfigured: this.serverSttConfigured,
              mediaRecorderSupported: this.onlineAudioEngine.isSupported(),
              language: this.currentLanguage,
              failedEngines: this.failedEngines
            });
            if (nextDecision.engineId !== engineId) {
              this.patchAudioState({ sttStatusMessage: `${errMsg} Switching to ${nextDecision.engineId}...` });
              this.switchEngineMidSession(nextDecision.engineId);
              return;
            }
          }
          this.patchAudioState({ sttStatusMessage: errMsg });
          if (this.isSessionActive && !this.isProcessingTurn && this.masterState === 'FINALIZING_TRANSCRIPT') {
            this.transitionState('LISTENING', 'stt_non_fatal_resume');
            if (!this.isMuted) {
              this.resumeActiveSpeechEngine('stt_non_fatal_resume');
            }
          }
        }
      },
      onStateChange: (subState: 'listening' | 'transcribing' | 'idle') => {
        if (
          subState === 'listening' &&
          this.isSessionActive &&
          !this.isProcessingTurn &&
          this.masterState === 'FINALIZING_TRANSCRIPT'
        ) {
          this.transitionState('LISTENING', 'engine_ready_after_empty_turn');
          if (!this.isMuted) {
            this.resumeActiveSpeechEngine('engine_ready_after_empty_turn');
          }
          return;
        }
        if (
          this.masterState === 'LISTENING' ||
          this.masterState === 'SPEECH_DETECTED' ||
          this.masterState === 'WAITING_FOR_CONFIRMATION' ||
          this.masterState === 'WAITING_FOR_CLARIFICATION'
        ) {
          const patch: Partial<AudioState> = {
            stateLabel: subState === 'transcribing' ? 'transcribing' : this.currentAudioState.stateLabel
          };
          if (isMobileBrowser && engineId === 'browser_web_speech') {
            patch.speechDetected = subState === 'transcribing';
          }
          this.patchAudioState(patch);
        }
      }
    };

    // Case 1: Browser Web Speech on mobile -> single-shot permission probe + release tracks so Android OS focus stays free
    if (engineId === 'browser_web_speech' && isMobileBrowser && hasGetUserMedia) {
      try {
        const probeStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: { ideal: true }, noiseSuppression: { ideal: true }, autoGainControl: { ideal: true } }
        });
        probeStream.getTracks().forEach((t) => t.stop());
      } catch (err: any) {
        const reason =
          err?.name === 'NotAllowedError'
            ? 'Microphone permission was denied. Allow mic access in Android site settings or use text input.'
            : err?.name === 'NotFoundError'
            ? 'No microphone hardware found on this device.'
            : 'Microphone unavailable on mobile browser. Text input remains active.';
        this.patchAudioState({ voiceInputAvailable: false, sttStatusMessage: reason, errorMessage: reason });
        capabilityDetectionService.recordDiagnosticEvent({
          event: 'mobile_mic_probe_failed',
          permissionState: err?.name || 'denied',
          engineId,
          failureReason: reason
        });
        return false;
      }

      this.speechRecognition.start(language, {
        ...commonCallbacks,
        onTurnComplete: async (fullText, confidence) => {
          capabilityDetectionService.recordDiagnosticEvent({
            event: 'turn_transcribed',
            permissionState: 'granted',
            engineId: 'browser_web_speech',
            hasTranscript: Boolean(fullText)
          });
          if (typeof confidence === 'number' && confidence > 0 && confidence < 0.52) {
            this.patchAudioState({
              sttStatusMessage: `Low speech confidence (${Math.round(confidence * 100)}%). Use "Correct transcript" if needed.`
            });
          } else {
            this.patchAudioState({ sttStatusMessage: null });
          }
          await this.handleFarmerInput(fullText);
        }
      });
      return true;
    }

    // Case 2: Desktop Browser Web Speech OR Local Offline Whisper OR Online Server MediaRecorder
    if (hasGetUserMedia) {
      try {
        await this.audioManager.start(
          (level, bands) => {
            this.patchAudioState({ audioLevel: level, audioBands: bands, speechDetected: level > 15 });
            if (engineId === 'online_server_stt') {
              this.onlineAudioEngine.onAudioEnergyLevel(level);
            }
          },
          () => {
            if (this.masterState === 'LISTENING') {
              this.transitionState('SPEECH_DETECTED', 'vad_energy_detected');
              if (this.vadDecayTimer) window.clearTimeout(this.vadDecayTimer);
              this.vadDecayTimer = window.setTimeout(() => {
                if (this.isSessionActive && this.masterState === 'SPEECH_DETECTED' && !this.isProcessingTurn) {
                  this.transitionState('LISTENING', 'vad_silence_decay');
                }
              }, 3200);
            }
          },
          (disconnectReason) => {
            micLockManager.releaseLock();
            this.patchAudioState({
              voiceInputAvailable: false,
              audioBands: undefined,
              sttStatusMessage: disconnectReason,
              errorMessage: disconnectReason
            });
            this.transitionState('ERROR', 'audio_device_disconnected');
          },
          engineId === 'offline_whisper'
            ? (pcm16k, rms) => this.offlineWhisperEngine.pushPcm16kChunk(pcm16k, rms)
            : undefined
        );
      } catch (micErr: any) {
        const reason =
          micErr?.name === 'NotAllowedError'
            ? 'Microphone permission denied. Allow mic access or type below.'
            : micErr?.name === 'NotFoundError'
            ? 'No microphone hardware found. You can continue using text input below.'
            : 'Microphone unavailable or busy. You can continue using text input below.';
        this.patchAudioState({
          voiceInputAvailable: false,
          audioBands: undefined,
          sttStatusMessage: reason,
          errorMessage: reason
        });
        return false;
      }
    }

    if (engineId === 'browser_web_speech') {
      this.speechRecognition.start(language, {
        ...commonCallbacks,
        onTurnComplete: async (fullText, confidence) => {
          capabilityDetectionService.recordDiagnosticEvent({
            event: 'turn_transcribed',
            permissionState: 'granted',
            engineId: 'browser_web_speech',
            hasTranscript: Boolean(fullText)
          });
          if (typeof confidence === 'number' && confidence > 0 && confidence < 0.52) {
            this.patchAudioState({
              sttStatusMessage: `Low speech confidence (${Math.round(confidence * 100)}%). Use "Correct transcript" if needed.`
            });
          } else {
            this.patchAudioState({ sttStatusMessage: null });
          }
          await this.handleFarmerInput(fullText);
        }
      });
    } else if (engineId === 'online_server_stt') {
      this.onlineAudioEngine.start(language, {
        ...commonCallbacks,
        onTurnComplete: async (res) => {
          capabilityDetectionService.recordDiagnosticEvent({
            event: 'turn_transcribed',
            permissionState: 'granted',
            engineId: res.engineId,
            audioFormat: res.audioFormat,
            audioBytes: res.audioBytes,
            durationMs: res.audioDurationMs,
            latencyMs: res.latencyMs,
            hasTranscript: Boolean(res.transcript)
          });
          await this.handleFarmerInput(res.transcript);
        }
      });
    } else if (engineId === 'offline_whisper') {
      this.offlineWhisperEngine.start(language, {
        ...commonCallbacks,
        onTurnComplete: async (res) => {
          capabilityDetectionService.recordDiagnosticEvent({
            event: 'offline_turn_transcribed',
            permissionState: 'granted',
            engineId: res.engineId,
            audioFormat: res.audioFormat,
            audioBytes: res.audioBytes,
            durationMs: res.audioDurationMs,
            latencyMs: res.latencyMs,
            hasTranscript: Boolean(res.transcript)
          });
          await this.handleFarmerInput(res.transcript);
        }
      });
    }

    return true;
  }

  public async handleFarmerInput(text: string, allowInterruptSpeech = false): Promise<void> {
    if (
      allowInterruptSpeech &&
      (this.masterState === 'SPEAKING' ||
        this.masterState === 'AUDIO_SETTLING' ||
        this.speechSynthesis.isSpeaking())
    ) {
      if (this.settlingTimer) {
        window.clearTimeout(this.settlingTimer);
        this.settlingTimer = null;
      }
      this.speechSynthesis.cancel();
      if (this.settlingTimer) {
        window.clearTimeout(this.settlingTimer);
        this.settlingTimer = null;
      }
      this.transitionState('LISTENING', 'barge_in_interrupted_speech');
    }

    if (
      this.isProcessingTurn ||
      this.masterState === 'PROCESSING' ||
      this.masterState === 'UNDERSTANDING' ||
      this.masterState === 'EXECUTING' ||
      (!allowInterruptSpeech && this.masterState === 'SPEAKING')
    ) {
      console.warn('[VoiceConversationManager] Ignored overlapping input during active turn.');
      return;
    }

    this.isProcessingTurn = true;
    this.transitionState('PROCESSING', 'farmer_input_received');
    this.audioManager.setMicrophoneEnabled(false);
    this.pauseAllSpeechEngines('processing_turn');
    this.callbacks.onTranscriptUpdate('', '');

    try {
      this.transitionState('UNDERSTANDING', 'analyzing_intent_and_context');
      await this.callbacks.onTurnFinalized(text);
    } finally {
      this.isProcessingTurn = false;
    }
  }

  public speakResponse(
    text: string,
    nextListeningState: 'LISTENING' | 'WAITING_FOR_CONFIRMATION' | 'WAITING_FOR_CLARIFICATION' = 'LISTENING'
  ): void {
    const conn = connectivityService.getState();

    this.audioManager.setMicrophoneEnabled(false);
    this.pauseAllSpeechEngines('assistant_about_to_speak');
    this.speechRecognition.registerAssistantResponse(text);

    if (this.masterState === 'UNDERSTANDING' || this.masterState === 'EXECUTING') {
      this.transitionState('EXECUTING', 'preparing_tts_response');
    }

    this.speechSynthesis.speak(text, this.currentLanguage, {
      isOnline: conn.isOnline,
      onStart: () => {
        this.transitionState('SPEAKING', 'real_tts_playback_started');
        this.audioManager.setMicrophoneEnabled(false);
      },
      onEnd: () => {
        this.transitionState('AUDIO_SETTLING', 'tts_finished_settling');
        if (this.settlingTimer) {
          window.clearTimeout(this.settlingTimer);
          this.settlingTimer = null;
        }
        this.settlingTimer = window.setTimeout(() => {
          if (!this.isSessionActive || this.isProcessingTurn) return;
          const postSpeechTarget =
            this.activeEngineId === 'offline_whisper' || connectivityService.getState().isOnline
              ? nextListeningState
              : 'OFFLINE';

          if (!this.isMuted && postSpeechTarget !== 'OFFLINE') {
            this.audioManager.setMicrophoneEnabled(true);
            this.transitionState(postSpeechTarget, 'audio_settled_auto_resume');
            this.resumeActiveSpeechEngine('audio_settled');
          } else {
            this.transitionState(postSpeechTarget, 'audio_settled_staying_muted');
          }
        }, 420);
      },
      onInterrupted: () => {
        if (this.settlingTimer) {
          window.clearTimeout(this.settlingTimer);
          this.settlingTimer = null;
        }
        const canListenNow = this.activeEngineId === 'offline_whisper' || connectivityService.getState().isOnline;
        const targetNext = canListenNow ? nextListeningState : 'OFFLINE';
        if (this.isSessionActive) {
          this.transitionState('INTERRUPTED', 'tts_interrupted');
          this.settlingTimer = window.setTimeout(() => {
            if (!this.isSessionActive || this.isProcessingTurn || this.masterState === 'SPEAKING') return;
            if (!this.isMuted && targetNext !== 'OFFLINE') {
              this.audioManager.setMicrophoneEnabled(true);
              this.transitionState(targetNext, 'interrupted_then_resumed');
              this.resumeActiveSpeechEngine('interrupted');
            } else {
              this.transitionState(targetNext, 'interrupted_then_settled');
            }
          }, 250);
        }
      },
      onError: (errMsg) => {
        const canListenNow = this.activeEngineId === 'offline_whisper' || connectivityService.getState().isOnline;
        const targetNext = canListenNow ? nextListeningState : 'OFFLINE';
        this.patchAudioState({ ttsStatusMessage: errMsg, voiceOutputAvailable: false });
        if (this.isSessionActive) {
          if (targetNext !== 'OFFLINE' && !this.isMuted) {
            this.audioManager.setMicrophoneEnabled(true);
            this.transitionState(targetNext, 'tts_error_fallthrough');
            this.resumeActiveSpeechEngine('tts_error_fallthrough');
          } else {
            this.transitionState(targetNext, 'tts_error_offline_fallthrough');
          }
        }
      }
    });
  }

  public stopSpeaking(): void {
    if (this.settlingTimer) {
      window.clearTimeout(this.settlingTimer);
      this.settlingTimer = null;
    }
    this.patchAudioState({ isSpeechPaused: false });
    const wasSpeaking = this.speechSynthesis.isSpeaking();
    this.speechSynthesis.cancel();
    if (!wasSpeaking && this.isSessionActive) {
      const canListenNow = this.activeEngineId === 'offline_whisper' || connectivityService.getState().isOnline;
      const targetNext = canListenNow ? 'LISTENING' : 'OFFLINE';
      if (!this.isMuted && targetNext === 'LISTENING') {
        this.audioManager.setMicrophoneEnabled(true);
        this.transitionState('LISTENING', 'manual_stop_speaking');
        this.resumeActiveSpeechEngine('manual_stop_speaking');
      } else {
        this.transitionState(targetNext, 'manual_stop_speaking_settled');
      }
    }
  }

  public togglePauseSpeaking(): boolean {
    if (!this.speechSynthesis.isSpeaking()) return false;
    if (this.speechSynthesis.isPaused()) {
      this.speechSynthesis.resume();
      this.patchAudioState({ isSpeechPaused: false, ttsStatus: 'Speaking' });
      return false;
    }
    this.speechSynthesis.pause();
    this.patchAudioState({ isSpeechPaused: true, ttsStatus: 'Speech paused' });
    return true;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.audioManager.setMicrophoneEnabled(false);
      this.pauseAllSpeechEngines('user_muted');
      this.patchAudioState({ isMuted: true, stateLabel: 'muted', audioBands: undefined });
    } else {
      this.audioManager.setMicrophoneEnabled(true);
      this.patchAudioState({ isMuted: false });
      if (
        this.masterState === 'LISTENING' ||
        this.masterState === 'WAITING_FOR_CONFIRMATION' ||
        this.masterState === 'WAITING_FOR_CLARIFICATION'
      ) {
        this.resumeActiveSpeechEngine('user_unmuted');
      }
    }
    return this.isMuted;
  }

  public async recoverFromError(): Promise<void> {
    this.patchAudioState({ errorMessage: null });
    this.speechSynthesis.resetOnlineCircuit();
    voiceStateMachine.forceReset('user_or_auto_error_recovery');
    await this.startSession(this.currentLanguage);
  }

  public endSession(): void {
    if (this.settlingTimer) {
      window.clearTimeout(this.settlingTimer);
      this.settlingTimer = null;
    }
    if (this.vadDecayTimer) {
      window.clearTimeout(this.vadDecayTimer);
      this.vadDecayTimer = null;
    }
    this.isSessionActive = false;
    this.isProcessingTurn = false;
    this.isMuted = false;
    this.audioManager.stop();
    this.speechRecognition.stop();
    this.onlineAudioEngine.stop();
    this.offlineWhisperEngine.stop();
    this.speechSynthesis.cancel();
    micLockManager.releaseLock();
    this.patchAudioState({ micLockConflict: false, audioLevel: 0, audioBands: undefined, speechDetected: false });
    this.transitionState('IDLE', 'session_ended');
  }

  public destroy(): void {
    this.endSession();
    if (this.micLockUnsub) {
      this.micLockUnsub();
      this.micLockUnsub = null;
    }
    if (this.voicesUnsub) {
      this.voicesUnsub();
      this.voicesUnsub = null;
    }
    if (this.modelUnsub) {
      this.modelUnsub();
      this.modelUnsub = null;
    }
    if (this.visibilityHandler && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
      this.visibilityHandler = null;
    }
  }
}
