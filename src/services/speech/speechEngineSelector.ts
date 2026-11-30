import { LanguageCode, SpeechEngineId } from '../../types';
import { offlineModelManager } from './offlineModelManager';

export interface EngineSelectionDecision {
  engineId: SpeechEngineId;
  reasonMessage: string;
  isOfflineReady: boolean;
}

export interface EngineSelectionInputs {
  preferredEngine: SpeechEngineId | 'auto';
  isOnline: boolean;
  isSecureContext: boolean;
  browserWebSpeechSupported: boolean;
  serverSttConfigured: boolean;
  mediaRecorderSupported: boolean;
  language: LanguageCode;
}

export class SpeechEngineSelector {
  public selectEngine(inputs: EngineSelectionInputs): EngineSelectionDecision {
    const readyModel = offlineModelManager.isAnyModelCachedReady();
    const langUpper = inputs.language.toUpperCase();

    if (!inputs.isSecureContext) {
      return {
        engineId: 'text_only',
        reasonMessage: 'HTTPS or localhost is required for microphone capture. Text mode active.',
        isOfflineReady: Boolean(readyModel)
      };
    }

    // Respect explicit user choice when that engine's prerequisites are satisfied
    if (inputs.preferredEngine === 'offline_whisper') {
      if (readyModel) {
        return {
          engineId: 'offline_whisper',
          reasonMessage: `Offline speech is ready (${readyModel}, ${langUpper} local Web Worker).`,
          isOfflineReady: true
        };
      }
      return {
        engineId: inputs.isOnline && inputs.browserWebSpeechSupported ? 'browser_web_speech' : 'text_only',
        reasonMessage: `Offline Whisper model not downloaded. Download in Voice Readiness or use text input.`,
        isOfflineReady: false
      };
    }

    if (inputs.preferredEngine === 'online_server_stt') {
      if (inputs.isOnline && inputs.serverSttConfigured && inputs.mediaRecorderSupported) {
        return {
          engineId: 'online_server_stt',
          reasonMessage: 'Using recorded audio + server /api/transcribe provider.',
          isOfflineReady: Boolean(readyModel)
        };
      }
      return {
        engineId: inputs.isOnline && inputs.browserWebSpeechSupported ? 'browser_web_speech' : readyModel ? 'offline_whisper' : 'text_only',
        reasonMessage: 'Server STT unavailable (KEY_NOT_SET or offline). Falling back to available engine.',
        isOfflineReady: Boolean(readyModel)
      };
    }

    if (inputs.preferredEngine === 'text_only') {
      return {
        engineId: 'text_only',
        reasonMessage: 'Text mode selected manually.',
        isOfflineReady: Boolean(readyModel)
      };
    }

    // Automatic capability-driven selection
    if (inputs.isOnline) {
      if (inputs.browserWebSpeechSupported) {
        return {
          engineId: 'browser_web_speech',
          reasonMessage: readyModel
            ? `Online Browser Speech active • Offline ${readyModel} cached for zero-internet use.`
            : 'Online Browser Web Speech active (zero API key required).',
          isOfflineReady: Boolean(readyModel)
        };
      }
      if (inputs.serverSttConfigured && inputs.mediaRecorderSupported) {
        return {
          engineId: 'online_server_stt',
          reasonMessage: 'Browser Web Speech unsupported — using MediaRecorder + server transcription.',
          isOfflineReady: Boolean(readyModel)
        };
      }
      if (readyModel) {
        return {
          engineId: 'offline_whisper',
          reasonMessage: `Browser Web Speech unavailable — running local offline ${readyModel}.`,
          isOfflineReady: true
        };
      }
      return {
        engineId: 'text_only',
        reasonMessage: 'Online speech recognition unavailable in this browser. Text mode available.',
        isOfflineReady: false
      };
    }

    // Offline mode: use genuine downloaded local Whisper model ONLY if verified in Cache Storage
    if (readyModel) {
      return {
        engineId: 'offline_whisper',
        reasonMessage: `Offline speech ready (${readyModel}) — processing audio locally on device.`,
        isOfflineReady: true
      };
    }

    return {
      engineId: 'text_only',
      reasonMessage: 'Offline mode: local speech model not downloaded. Text mode available (download Whisper model when online).',
      isOfflineReady: false
    };
  }
}

export const speechEngineSelector = new SpeechEngineSelector();
