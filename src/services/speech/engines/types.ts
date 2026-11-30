import { LanguageCode, MasterConversationState, SpeechEngineId, SpeechEngineResult } from '../../../types';

export interface SpeechEngineCallbacks {
  onTranscriptUpdate: (interim: string, finalSoFar: string) => void;
  onTurnComplete: (result: SpeechEngineResult) => void;
  onFinalizingTranscript?: () => void;
  onError: (message: string, isFatal: boolean) => void;
  onStateChange: (state: 'listening' | 'transcribing' | 'idle') => void;
}

export interface SpeechEngine {
  readonly id: SpeechEngineId;
  readonly displayName: string;
  readonly isOfflineCapable: boolean;
  isSupported(): boolean;
  start(language: LanguageCode, callbacks: SpeechEngineCallbacks): void | Promise<void>;
  pauseRecognition(reason?: string): void;
  resumeRecognition(reason?: string): void;
  stop(): void;
  setLanguage(language: LanguageCode): void;
  setState(state: MasterConversationState): void;
  registerAssistantResponse?(text: string): void;
  finalizeTurn?(): void;
}
