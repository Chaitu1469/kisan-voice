import { LanguageCode } from '../../types';
import { getLanguageInfo } from '../../data/languages';

// TypeScript declaration for Web Speech API
interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message?: string;
}

interface WebkitSpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (event: Event) => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: (event: Event) => void;
  onspeechend?: (event: Event) => void;
}

declare global {
  interface Window {
    SpeechRecognition?: {
      new (): WebkitSpeechRecognition;
    };
    webkitSpeechRecognition?: {
      new (): WebkitSpeechRecognition;
    };
  }
}

export class SpeechRecognitionService {
  private recognition: WebkitSpeechRecognition | null = null;
  private isSessionActive: boolean = false;
  private currentLanguage: LanguageCode = 'te';
  private silenceTimer: number | null = null;
  private accumulatedFinalTranscript: string = '';
  private currentInterimTranscript: string = '';
  private isRestarting: boolean = false;

  // Callbacks
  private onTranscriptUpdate?: (interim: string, finalSoFar: string) => void;
  private onTurnComplete?: (fullText: string) => void;
  private onError?: (errorMessage: string, isFatal: boolean) => void;
  private onStateChange?: (state: 'listening' | 'transcribing' | 'idle') => void;

  constructor() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      this.recognition = new SpeechRec();
      this.setupRecognition();
    }
  }

  public isSupported(): boolean {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  private setupRecognition(): void {
    if (!this.recognition) return;

    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 1;

    this.recognition.onstart = () => {
      this.isRestarting = false;
      if (this.onStateChange) this.onStateChange('listening');
    };

    this.recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPart = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          this.accumulatedFinalTranscript += ' ' + transcriptPart;
        } else {
          interim += transcriptPart;
        }
      }

      this.currentInterimTranscript = interim;

      if (this.onTranscriptUpdate) {
        this.onTranscriptUpdate(this.currentInterimTranscript, this.accumulatedFinalTranscript.trim());
      }

      if (this.onStateChange) {
        this.onStateChange('transcribing');
      }

      // Reset turn silence timer
      this.resetSilenceTimer();
    };

    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.warn('SpeechRecognition error:', event.error);
      if (event.error === 'not-allowed') {
        this.isSessionActive = false;
        if (this.onError) {
          this.onError('Microphone permission was denied. Please allow microphone access.', true);
        }
      } else if (event.error === 'no-speech') {
        // Normal silence between sentences - keep listening if session is active
        if (this.onStateChange) this.onStateChange('listening');
      } else if (event.error === 'network') {
        if (this.onError) {
          this.onError('Network connection error for speech recognition. Falling back to offline mode.', false);
        }
      }
    };

    this.recognition.onend = () => {
      // Auto-restart if user has not explicitly stopped the continuous conversation
      if (this.isSessionActive && !this.isRestarting) {
        this.isRestarting = true;
        setTimeout(() => {
          if (this.isSessionActive && this.recognition) {
            try {
              this.recognition.start();
            } catch (e) {
              console.log('Recognition restart notice:', e);
              this.isRestarting = false;
            }
          }
        }, 200);
      } else {
        if (this.onStateChange) this.onStateChange('idle');
      }
    };
  }

  private resetSilenceTimer(): void {
    if (this.silenceTimer !== null) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }

    // When speaker pauses for 1400ms after speech, conclude current conversational turn
    this.silenceTimer = window.setTimeout(() => {
      this.finalizeTurn();
    }, 1400);
  }

  public finalizeTurn(): void {
    if (this.silenceTimer !== null) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }

    const fullText = (this.accumulatedFinalTranscript + ' ' + this.currentInterimTranscript).trim();

    if (fullText.length > 0) {
      this.accumulatedFinalTranscript = '';
      this.currentInterimTranscript = '';
      if (this.onTranscriptUpdate) {
        this.onTranscriptUpdate('', '');
      }
      if (this.onTurnComplete) {
        this.onTurnComplete(fullText);
      }
    }
  }

  public start(
    language: LanguageCode,
    callbacks: {
      onTranscriptUpdate: (interim: string, finalSoFar: string) => void;
      onTurnComplete: (fullText: string) => void;
      onError: (message: string, isFatal: boolean) => void;
      onStateChange: (state: 'listening' | 'transcribing' | 'idle') => void;
    }
  ): void {
    this.currentLanguage = language;
    this.onTranscriptUpdate = callbacks.onTranscriptUpdate;
    this.onTurnComplete = callbacks.onTurnComplete;
    this.onError = callbacks.onError;
    this.onStateChange = callbacks.onStateChange;

    this.accumulatedFinalTranscript = '';
    this.currentInterimTranscript = '';
    this.isSessionActive = true;

    if (!this.recognition) {
      callbacks.onError('Web Speech API is not natively supported in this browser. Please use Chrome/Edge or manual input.', false);
      return;
    }

    const langInfo = getLanguageInfo(language);
    this.recognition.lang = langInfo.speechCode;

    try {
      this.recognition.start();
    } catch (err) {
      console.warn('SpeechRecognition start notice:', err);
    }
  }

  public setLanguage(language: LanguageCode): void {
    this.currentLanguage = language;
    if (this.recognition) {
      const langInfo = getLanguageInfo(language);
      this.recognition.lang = langInfo.speechCode;
    }
  }

  public pauseRecognition(): void {
    if (this.recognition && this.isSessionActive) {
      try {
        this.recognition.stop();
      } catch (e) {
        console.log('Pause recognition notice:', e);
      }
    }
  }

  public resumeRecognition(): void {
    if (this.recognition && this.isSessionActive) {
      try {
        this.recognition.start();
      } catch (e) {
        console.log('Resume recognition notice:', e);
      }
    }
  }

  public stop(): void {
    this.isSessionActive = false;
    this.isRestarting = false;

    if (this.silenceTimer !== null) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }

    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (err) {
        console.log('Recognition stop notice:', err);
      }
    }

    this.accumulatedFinalTranscript = '';
    this.currentInterimTranscript = '';
  }

  public getSessionActive(): boolean {
    return this.isSessionActive;
  }
}
