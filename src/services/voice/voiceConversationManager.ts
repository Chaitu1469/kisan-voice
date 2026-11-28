import { AudioState, ConversationState, LanguageCode, MasterConversationState } from '../../types';
import { AudioManager } from '../audio/audioManager';
import { SpeechRecognitionService } from '../speech/speechRecognitionService';
import { SpeechSynthesisService } from '../tts/speechSynthesisService';
import { connectivityService } from '../connectivity/connectivityService';
import { voiceStateMachine, masterStateToLabel } from './voiceStateMachine';

export interface VoiceManagerCallbacks {
  onAudioStateChange: (state: AudioState) => void;
  onTranscriptUpdate: (interim: string, finalSoFar: string) => void;
  onTurnFinalized: (text: string) => Promise<void>;
}

/**
 * VoiceConversationManager:
 * Enforces the complete real-time half-duplex voice lifecycle:
 * IDLE -> AUDIO_INITIALIZATION -> LISTENING -> PROCESSING -> UNDERSTANDING ->
 * EXECUTING -> SPEAKING -> AUDIO_SETTLING -> LISTENING
 */
export class VoiceConversationManager {
  public audioManager: AudioManager;
  public speechRecognition: SpeechRecognitionService;
  public speechSynthesis: SpeechSynthesisService;

  private masterState: MasterConversationState = 'IDLE';
  private isSessionActive: boolean = false;
  private isProcessingTurn: boolean = false;
  private isMuted: boolean = false;
  private currentLanguage: LanguageCode = 'te';
  private settlingTimer: number | null = null;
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
    voiceInputAvailable: true,
    voiceOutputAvailable: true,
    sttStatusMessage: null,
    ttsStatusMessage: null
  };

  constructor(callbacks: VoiceManagerCallbacks, initialLang: LanguageCode = 'te') {
    this.callbacks = callbacks;
    this.currentLanguage = initialLang;
    this.audioManager = new AudioManager();
    this.speechRecognition = new SpeechRecognitionService();
    this.speechSynthesis = new SpeechSynthesisService();
    this.speechSynthesis.setStatusListener((ttsStatus) => {
      this.patchAudioState({ ttsStatusMessage: ttsStatus });
    });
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

  public setLanguage(lang: LanguageCode): void {
    this.currentLanguage = lang;
    this.speechRecognition.setLanguage(lang);
    this.updateCapabilitiesStatus();
  }

  public updateCapabilitiesStatus(): void {
    const conn = connectivityService.getState();
    if (conn.isOnline) {
      this.speechSynthesis.resetOnlineCircuit();
    }
    const sttSupported = this.speechRecognition.isSupported() && conn.isOnline;
    const ttsSupported = this.speechSynthesis.isLanguageSpeakable(this.currentLanguage, conn.isOnline);
    const ttsStatus = this.speechSynthesis.computeCapabilityStatus(this.currentLanguage, conn.isOnline);

    let sttMsg: string | null = null;
    if (!this.speechRecognition.isSupported()) {
      sttMsg = 'Browser speech recognition is unavailable here. Use text input below.';
    } else if (!conn.isOnline) {
      sttMsg = 'Offline mode: Browser microphone ASR needs internet. Use text input or quick commands.';
    }

    let ttsMsg: string | null = ttsStatus;
    if (!ttsSupported) {
      ttsMsg = conn.isOnline
        ? 'TTS provider unavailable. Text responses work normally.'
        : 'Offline voice unavailable for this language. Text responses work normally.';
    }

    this.patchAudioState({
      voiceInputAvailable: sttSupported,
      voiceOutputAvailable: ttsSupported,
      sttStatusMessage: sttMsg,
      ttsStatusMessage: ttsMsg
    });
  }

  private patchAudioState(patch: Partial<AudioState>): void {
    this.currentAudioState = { ...this.currentAudioState, ...patch };
    this.callbacks.onAudioStateChange(this.currentAudioState);
  }

  public transitionState(nextState: MasterConversationState, reason: string = ''): void {
    const prev = this.masterState;
    this.masterState = nextState;
    console.log(`[VoiceConversationManager] STATE: ${prev} -> ${nextState} | Reason: "${reason}"`);

    // Drive the central 17-state machine
    voiceStateMachine.transition(nextState, reason);

    this.speechRecognition.setState(nextState);

    let label: ConversationState = 'idle';
    if (nextState === 'AUDIO_INITIALIZATION') label = 'initializing';
    else if (nextState === 'INITIALIZING_AUDIO') label = 'initializing';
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
    this.isMuted = false;
    this.transitionState('INITIALIZING_AUDIO', 'user_started_session');

    await this.speechSynthesis.unlockAudio();

    try {
      await this.audioManager.start(
        (level) => {
          this.patchAudioState({
            audioLevel: level,
            speechDetected: level > 15
          });
        },
        () => {
          if (this.masterState === 'LISTENING') {
            this.transitionState('SPEECH_DETECTED', 'vad_energy_detected');
          }
        },
        (disconnectReason) => {
          this.patchAudioState({
            voiceInputAvailable: false,
            sttStatusMessage: disconnectReason,
            errorMessage: disconnectReason
          });
          this.transitionState('ERROR', 'audio_device_disconnected');
        }
      );
    } catch (micErr: any) {
      // Allow text-based conversation fallback even if microphone is missing/denied
      this.patchAudioState({
        voiceInputAvailable: false,
        sttStatusMessage: 'Microphone unavailable or denied. You can continue using text input below.',
        errorMessage: 'Microphone access denied or unavailable. Text fallback is active.'
      });
    }

    this.updateCapabilitiesStatus();

    const conn = connectivityService.getState();
    if (this.speechRecognition.isSupported() && conn.isOnline) {
      this.speechRecognition.start(language, {
        onTranscriptUpdate: (interim, finalSoFar) => {
          const st = this.masterState;
          if (
            st === 'LISTENING' ||
            st === 'WAITING_FOR_CONFIRMATION' ||
            st === 'WAITING_FOR_CLARIFICATION'
          ) {
            this.callbacks.onTranscriptUpdate(interim, finalSoFar);
          }
        },
        onTurnComplete: async (fullText) => {
          await this.handleFarmerInput(fullText);
        },
        onError: (errMsg, isFatal) => {
          if (isFatal) {
            this.transitionState('ERROR', `stt_fatal: ${errMsg}`);
            this.patchAudioState({ errorMessage: errMsg, voiceInputAvailable: false });
          } else {
            this.patchAudioState({ sttStatusMessage: errMsg });
          }
        },
        onStateChange: (subState) => {
          if (
            this.masterState === 'LISTENING' ||
            this.masterState === 'WAITING_FOR_CONFIRMATION' ||
            this.masterState === 'WAITING_FOR_CLARIFICATION'
          ) {
            this.patchAudioState({
              stateLabel: subState === 'transcribing' ? 'transcribing' : this.currentAudioState.stateLabel
            });
          }
        }
      });
    }

    this.transitionState('LISTENING', 'audio_pipeline_ready');
  }

  public async handleFarmerInput(text: string): Promise<void> {
    if (
      this.isProcessingTurn ||
      this.masterState === 'PROCESSING' ||
      this.masterState === 'UNDERSTANDING' ||
      this.masterState === 'EXECUTING' ||
      this.masterState === 'SPEAKING'
    ) {
      console.warn('[VoiceConversationManager] Ignored overlapping input during active turn.');
      return;
    }

    this.isProcessingTurn = true;
    this.transitionState('PROCESSING', 'farmer_input_received');
    this.audioManager.setMicrophoneEnabled(false);
    this.speechRecognition.pauseRecognition('processing_turn');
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

    // Mute hardware mic and abort STT BEFORE speaking
    this.audioManager.setMicrophoneEnabled(false);
    this.speechRecognition.pauseRecognition('assistant_about_to_speak');
    this.speechRecognition.registerAssistantResponse(text);

    // Pre-emptively enter EXECUTING so UI doesn't stay stuck on UNDERSTANDING
    if (this.masterState === 'UNDERSTANDING' || this.masterState === 'EXECUTING') {
      this.transitionState('EXECUTING', 'preparing_tts_response');
    }

    this.speechSynthesis.speak(text, this.currentLanguage, {
      isOnline: conn.isOnline,
      onStart: () => {
        // Only transition to SPEAKING when actual audio playback has begun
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
          if (!this.isSessionActive) return;
          if (!this.isMuted) {
            this.audioManager.setMicrophoneEnabled(true);
            this.transitionState(nextListeningState, 'audio_settled_auto_resume');
            if (this.speechRecognition.isSupported() && connectivityService.getState().isOnline) {
              this.speechRecognition.resumeRecognition('audio_settled');
            }
          } else {
            this.transitionState(nextListeningState, 'audio_settled_staying_muted');
          }
        }, 420);
      },
      onInterrupted: () => {
        if (this.settlingTimer) {
          window.clearTimeout(this.settlingTimer);
          this.settlingTimer = null;
        }
        if (this.isSessionActive && !this.isMuted) {
          this.audioManager.setMicrophoneEnabled(true);
          this.transitionState('INTERRUPTED', 'tts_interrupted');
          setTimeout(() => {
            if (this.isSessionActive && !this.isMuted) {
              this.transitionState(nextListeningState, 'interrupted_then_resumed');
              this.speechRecognition.resumeRecognition('interrupted');
            }
          }, 300);
        }
      },
      onError: (errMsg) => {
        // TTS failed — still re-enable mic so conversation can continue via text
        this.patchAudioState({ ttsStatusMessage: errMsg, voiceOutputAvailable: false });
        if (this.isSessionActive) {
          this.audioManager.setMicrophoneEnabled(true);
          this.transitionState(nextListeningState, 'tts_error_fallthrough');
          if (this.speechRecognition.isSupported() && connectivityService.getState().isOnline) {
            this.speechRecognition.resumeRecognition('tts_error_fallthrough');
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
    this.speechSynthesis.cancel();
    if (!this.isMuted) {
      this.audioManager.setMicrophoneEnabled(true);
      this.transitionState('LISTENING', 'manual_stop_speaking');
      this.speechRecognition.resumeRecognition('manual_stop_speaking');
    } else {
      this.transitionState('LISTENING', 'manual_stop_speaking_muted');
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.audioManager.setMicrophoneEnabled(false);
      this.speechRecognition.pauseRecognition('user_muted');
      this.patchAudioState({ isMuted: true, stateLabel: 'muted' });
    } else {
      this.audioManager.setMicrophoneEnabled(true);
      this.patchAudioState({ isMuted: false });
      if (
        this.masterState === 'LISTENING' ||
        this.masterState === 'WAITING_FOR_CONFIRMATION' ||
        this.masterState === 'WAITING_FOR_CLARIFICATION'
      ) {
        this.speechRecognition.resumeRecognition('user_unmuted');
      }
    }
    return this.isMuted;
  }

  /**
   * Recover safely from ERROR state without requiring a page refresh.
   */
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
    this.isSessionActive = false;
    this.isProcessingTurn = false;
    this.isMuted = false;
    this.audioManager.stop();
    this.speechRecognition.stop();
    this.speechSynthesis.cancel();
    this.transitionState('IDLE', 'session_ended');
  }
}
