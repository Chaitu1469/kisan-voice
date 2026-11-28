import { LanguageCode } from '../../types';
import { getLanguageInfo } from '../../data/languages';

export class SpeechSynthesisService {
  private synth: SpeechSynthesis | null = null;
  private isSpeakingActive: boolean = false;
  private queuedSegments: string[] = [];
  private currentLanguage: LanguageCode = 'te';
  private currentSegmentIndex: number = 0;

  // Callbacks
  private onStartCallback?: () => void;
  private onEndCallback?: () => void;
  private onInterruptedCallback?: () => void;
  private onErrorCallback?: (errorMsg: string) => void;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      // Warm up voices
      this.synth.getVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => {
          this.synth?.getVoices();
        };
      }
    }
  }

  public isSupported(): boolean {
    return !!this.synth;
  }

  /**
   * Get freshest list of available voices matching the target language
   */
  public getAvailableVoicesForLanguage(language: LanguageCode): SpeechSynthesisVoice[] {
    if (!this.synth) return [];
    const allVoices = this.synth.getVoices();
    const langInfo = getLanguageInfo(language);
    const code = langInfo.code.toLowerCase();
    const speechCode = langInfo.speechCode.toLowerCase();

    // 1. Exact match e.g. 'te-IN' or 'hi-IN'
    const exact = allVoices.filter(
      (v) => v.lang.toLowerCase() === speechCode || v.lang.toLowerCase().replace('_', '-') === speechCode
    );
    if (exact.length > 0) return exact;

    // 2. Prefix match e.g. starts with 'te' or 'hi'
    const prefix = allVoices.filter((v) => v.lang.toLowerCase().startsWith(code));
    if (prefix.length > 0) return prefix;

    // 3. Name match e.g. 'Telugu' or 'Hindi' in voice name
    const byName = allVoices.filter(
      (v) => v.name.toLowerCase().includes(langInfo.name.toLowerCase()) ||
             v.name.toLowerCase().includes(langInfo.nativeName.toLowerCase())
    );
    return byName;
  }

  /**
   * Splits a long text into complete, natural sentences for reliable streaming playback
   */
  private splitIntoSentences(text: string): string[] {
    if (!text || text.trim().length === 0) return [];

    // Split on sentence-ending punctuation: period, question mark, exclamation, or Indic danda (।)
    const rawSegments = text.match(/[^.!?।\n]+[.!?।\n]*/g) || [text];
    const cleaned = rawSegments
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    return cleaned.length > 0 ? cleaned : [text];
  }

  /**
   * Speaks the complete displayed answer aloud in the exact language selected.
   * Splits long text into manageable sentences to prevent browser utterance timeouts.
   */
  public speak(
    text: string,
    language: LanguageCode,
    options?: {
      onStart?: () => void;
      onEnd?: () => void;
      onInterrupted?: () => void;
      onError?: (error: string) => void;
      rate?: number;
      pitch?: number;
    }
  ): void {
    if (!this.synth) {
      console.warn('[SpeechSynthesis] Synthesis not available');
      if (options?.onError) options.onError('Speech synthesis is not supported on this browser.');
      if (options?.onEnd) options.onEnd();
      return;
    }

    // Cancel any ongoing playback immediately
    this.cancel();

    this.onStartCallback = options?.onStart;
    this.onEndCallback = options?.onEnd;
    this.onInterruptedCallback = options?.onInterrupted;
    this.onErrorCallback = options?.onError;
    this.currentLanguage = language;

    // Segment text
    this.queuedSegments = this.splitIntoSentences(text);
    this.currentSegmentIndex = 0;

    if (this.queuedSegments.length === 0) {
      if (this.onEndCallback) this.onEndCallback();
      return;
    }

    this.isSpeakingActive = true;
    if (this.onStartCallback) this.onStartCallback();

    // Play first segment
    this.playNextSegment(options?.rate || 0.95, options?.pitch || 1.0);
  }

  private playNextSegment(rate: number, pitch: number): void {
    if (!this.synth || !this.isSpeakingActive) {
      return;
    }

    if (this.currentSegmentIndex >= this.queuedSegments.length) {
      this.isSpeakingActive = false;
      this.queuedSegments = [];
      this.currentSegmentIndex = 0;
      if (this.onEndCallback) this.onEndCallback();
      return;
    }

    const segmentText = this.queuedSegments[this.currentSegmentIndex];
    const utterance = new SpeechSynthesisUtterance(segmentText);
    const langInfo = getLanguageInfo(this.currentLanguage);
    utterance.lang = langInfo.speechCode;
    utterance.rate = rate;
    utterance.pitch = pitch;

    // Pick best matching voice
    const matchingVoices = this.getAvailableVoicesForLanguage(this.currentLanguage);
    if (matchingVoices.length > 0) {
      // Prefer Google / Microsoft online or natural voices
      const naturalVoice = matchingVoices.find((v) => !v.localService || v.name.includes('Natural') || v.name.includes('Google'));
      utterance.voice = naturalVoice || matchingVoices[0];
    }

    utterance.onend = () => {
      this.currentSegmentIndex++;
      this.playNextSegment(rate, pitch);
    };

    utterance.onerror = (event) => {
      // If cancelled intentionally via barge-in, do not treat as fatal error
      if (event.error === 'canceled' || event.error === 'interrupted') {
        return;
      }
      console.warn('[SpeechSynthesis] Utterance error:', event.error);
      this.currentSegmentIndex++;
      // Attempt remaining segments or notify error
      if (this.currentSegmentIndex < this.queuedSegments.length) {
        this.playNextSegment(rate, pitch);
      } else {
        this.isSpeakingActive = false;
        if (this.onErrorCallback) {
          this.onErrorCallback(`Audio playback encountered an issue: ${event.error}`);
        }
        if (this.onEndCallback) this.onEndCallback();
      }
    };

    try {
      this.synth.speak(utterance);
    } catch (err) {
      console.error('[SpeechSynthesis] speak() threw exception:', err);
      this.isSpeakingActive = false;
      if (this.onErrorCallback) {
        this.onErrorCallback('Unable to play audio utterance.');
      }
      if (this.onEndCallback) this.onEndCallback();
    }
  }

  /**
   * Barge-In Interruption:
   * Instantly stops currently playing audio and clears all pending segments.
   */
  public cancel(): void {
    if (this.synth) {
      const wasSpeaking = this.isSpeakingActive;
      this.isSpeakingActive = false;
      this.queuedSegments = [];
      this.currentSegmentIndex = 0;

      try {
        this.synth.cancel();
      } catch (e) {
        console.warn('Synth cancel notice:', e);
      }

      if (wasSpeaking && this.onInterruptedCallback) {
        this.onInterruptedCallback();
      }
    }
  }

  public isSpeaking(): boolean {
    return this.isSpeakingActive || (this.synth ? this.synth.speaking : false);
  }
}
