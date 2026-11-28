import { LanguageCode } from '../../types';
import { getLanguageInfo } from '../../data/languages';

export class SpeechSynthesisService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isSpeakingActive: boolean = false;
  private availableVoices: SpeechSynthesisVoice[] = [];

  // Callbacks
  private onStartCallback?: () => void;
  private onEndCallback?: () => void;
  private onInterruptedCallback?: () => void;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices(): void {
    if (!this.synth) return;
    this.availableVoices = this.synth.getVoices();
  }

  public isSupported(): boolean {
    return !!this.synth;
  }

  public getAvailableVoicesForLanguage(language: LanguageCode): SpeechSynthesisVoice[] {
    const langInfo = getLanguageInfo(language);
    const prefix = langInfo.code;
    return this.availableVoices.filter(
      (v) => v.lang.toLowerCase().startsWith(prefix) || v.lang.toLowerCase().includes(langInfo.speechCode.toLowerCase())
    );
  }

  public speak(
    text: string,
    language: LanguageCode,
    options?: {
      onStart?: () => void;
      onEnd?: () => void;
      onInterrupted?: () => void;
      rate?: number;
      pitch?: number;
    }
  ): void {
    if (!this.synth) {
      console.warn('SpeechSynthesis not available in this environment');
      if (options?.onEnd) options.onEnd();
      return;
    }

    // Cancel any ongoing speech immediately before starting new speech
    this.cancel();

    this.onStartCallback = options?.onStart;
    this.onEndCallback = options?.onEnd;
    this.onInterruptedCallback = options?.onInterrupted;

    const utterance = new SpeechSynthesisUtterance(text);
    const langInfo = getLanguageInfo(language);
    utterance.lang = langInfo.speechCode;
    utterance.rate = options?.rate || 0.95; // Slightly slower for clarity in rural agriculture
    utterance.pitch = options?.pitch || 1.0;

    // Pick best matching voice
    const matchingVoices = this.getAvailableVoicesForLanguage(language);
    if (matchingVoices.length > 0) {
      // Prefer regional voice (Google / Microsoft Indic voices)
      const preferred = matchingVoices.find((v) => !v.localService) || matchingVoices[0];
      utterance.voice = preferred;
    }

    utterance.onstart = () => {
      this.isSpeakingActive = true;
      if (this.onStartCallback) this.onStartCallback();
    };

    utterance.onend = () => {
      this.isSpeakingActive = false;
      this.currentUtterance = null;
      if (this.onEndCallback) this.onEndCallback();
    };

    utterance.onerror = (event) => {
      console.warn('SpeechSynthesis error:', event);
      this.isSpeakingActive = false;
      this.currentUtterance = null;
      if (this.onEndCallback) this.onEndCallback();
    };

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  /**
   * Barge-in cancellation:
   * Instantly stops audio playback when farmer begins speaking.
   */
  public cancel(): void {
    if (this.synth) {
      const wasSpeaking = this.isSpeakingActive;
      this.isSpeakingActive = false;
      this.synth.cancel();
      this.currentUtterance = null;

      if (wasSpeaking && this.onInterruptedCallback) {
        this.onInterruptedCallback();
      }
    }
  }

  public isSpeaking(): boolean {
    return this.isSpeakingActive || (this.synth ? this.synth.speaking : false);
  }
}
