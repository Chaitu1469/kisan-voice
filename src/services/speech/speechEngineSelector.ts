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
  failedEngines?: Set<SpeechEngineId>;
}

export class SpeechEngineSelector {
  public selectEngine(inputs: EngineSelectionInputs): EngineSelectionDecision {
    const readyModel = offlineModelManager.isAnyModelCachedReady();
    const langUpper = inputs.language.toUpperCase();
    const failed = inputs.failedEngines || new Set<SpeechEngineId>();
    const webSpeechUsable = inputs.browserWebSpeechSupported && !failed.has('browser_web_speech');
    const serverSttUsable = inputs.isOnline && inputs.serverSttConfigured && inputs.mediaRecorderSupported && !failed.has('online_server_stt');
    const whisperUsable = Boolean(readyModel) && !failed.has('offline_whisper');

    if (!inputs.isSecureContext) {
      return {
        engineId: 'text_only',
        reasonMessage: 'HTTPS or localhost is required for microphone capture. Text mode active.',
        isOfflineReady: Boolean(readyModel)
      };
    }

    // Respect explicit user choice when that engine's prerequisites are satisfied
    if (inputs.preferredEngine === 'offline_whisper') {
      if (whisperUsable && readyModel) {
        return {
          engineId: 'offline_whisper',
          reasonMessage: `Offline speech selected (${readyModel}, ${langUpper} local Web Worker).`,
          isOfflineReady: true
        };
      }
      return {
        engineId: inputs.isOnline && webSpeechUsable ? 'browser_web_speech' : 'text_only',
        reasonMessage: `Offline Whisper model not downloaded or failed to initialize. Download in Voice Readiness or use text input.`,
        isOfflineReady: false
      };
    }

    if (inputs.preferredEngine === 'online_server_stt') {
      if (serverSttUsable) {
        return {
          engineId: 'online_server_stt',
          reasonMessage: 'Using recorded audio + server /api/transcribe provider.',
          isOfflineReady: Boolean(readyModel)
        };
      }
      return {
        engineId: inputs.isOnline && webSpeechUsable ? 'browser_web_speech' : whisperUsable ? 'offline_whisper' : 'text_only',
        reasonMessage: 'Server STT unavailable (KEY_NOT_SET or offline). Falling back to available engine.',
        isOfflineReady: Boolean(readyModel)
      };
    }

    if (inputs.preferredEngine === 'browser_web_speech') {
      if (inputs.isOnline && webSpeechUsable) {
        return {
          engineId: 'browser_web_speech',
          reasonMessage: 'Online Browser Web Speech selected.',
          isOfflineReady: Boolean(readyModel)
        };
      }
      return {
        engineId: whisperUsable ? 'offline_whisper' : serverSttUsable ? 'online_server_stt' : 'text_only',
        reasonMessage: 'Browser speech recognition unavailable or offline. Switched to next available engine.',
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
      if (webSpeechUsable) {
        return {
          engineId: 'browser_web_speech',
          reasonMessage: whisperUsable
            ? `Online Browser Speech active • Offline ${readyModel} cached for zero-internet fallback.`
            : 'Online Browser Web Speech active (zero API key required).',
          isOfflineReady: Boolean(readyModel)
        };
      }
      if (serverSttUsable) {
        return {
          engineId: 'online_server_stt',
          reasonMessage: 'Browser Web Speech unsupported/unavailable — using MediaRecorder + server transcription.',
          isOfflineReady: Boolean(readyModel)
        };
      }
      if (whisperUsable) {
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
    if (whisperUsable) {
      return {
        engineId: 'offline_whisper',
        reasonMessage: `Offline speech ready (${readyModel}) — processing audio locally on device.`,
        isOfflineReady: true
      };
    }

    return {
      engineId: 'text_only',
      reasonMessage: 'Offline mode: local speech model not downloaded or failed. Text mode available.',
      isOfflineReady: false
    };
  }
}

export const speechEngineSelector = new SpeechEngineSelector();
