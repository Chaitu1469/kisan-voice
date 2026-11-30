import { CapabilityReport, LanguageCode, SpeechEngineId, VoiceDiagnosticEvent } from '../../types';
import { AudioManager } from '../audio/audioManager';
import { getLanguageInfo } from '../../data/languages';
import { offlineModelManager } from './offlineModelManager';

const MAX_DIAGNOSTIC_EVENTS = 30;

export class CapabilityDetectionService {
  private events: VoiceDiagnosticEvent[] = [];

  public detectBrowserAndOs(): { browserName: string; osName: string; isMobile: boolean; isAndroid: boolean; shortUa: string } {
    if (typeof navigator === 'undefined') {
      return { browserName: 'Node', osName: 'Headless', isMobile: false, isAndroid: false, shortUa: 'Node.js' };
    }
    const ua = navigator.userAgent || '';
    const isAndroid = /Android/i.test(ua);
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
    let osName = 'Unknown OS';
    if (isAndroid) osName = 'Android';
    else if (/iPhone|iPad|iPod/i.test(ua)) osName = 'iOS';
    else if (/Windows/i.test(ua)) osName = 'Windows';
    else if (/Mac OS/i.test(ua)) osName = 'macOS';
    else if (/Linux/i.test(ua)) osName = 'Linux';

    let browserName = 'Unknown Browser';
    if (/EdgA?\/([\d.]+)/.test(ua)) {
      const m = ua.match(/EdgA?\/([\d.]+)/);
      browserName = `Edge ${m?.[1]?.split('.')[0] || ''}`.trim();
    } else if (/Chrome\/([\d.]+)/.test(ua) && !/Edg/i.test(ua)) {
      const m = ua.match(/Chrome\/([\d.]+)/);
      browserName = `Chrome ${m?.[1]?.split('.')[0] || ''}`.trim();
    } else if (/Firefox\/([\d.]+)/.test(ua)) {
      const m = ua.match(/Firefox\/([\d.]+)/);
      browserName = `Firefox ${m?.[1]?.split('.')[0] || ''}`.trim();
    } else if (/Safari\/([\d.]+)/.test(ua) && !/Chrome/i.test(ua)) {
      browserName = 'Safari';
    }

    return {
      browserName,
      osName,
      isMobile,
      isAndroid,
      shortUa: `${browserName} / ${osName}`
    };
  }

  public recordDiagnosticEvent(ev: Omit<VoiceDiagnosticEvent, 'timestamp' | 'deviceBrowser'>): void {
    const info = this.detectBrowserAndOs();
    const sanitized: VoiceDiagnosticEvent = {
      ...ev,
      timestamp: new Date().toISOString(),
      deviceBrowser: info.shortUa
    };
    this.events.push(sanitized);
    if (this.events.length > MAX_DIAGNOSTIC_EVENTS) {
      this.events.shift();
    }
  }

  public getRecentDiagnostics(): VoiceDiagnosticEvent[] {
    return [...this.events];
  }

  public async probeAllCapabilities(
    language: LanguageCode,
    opts: {
      internetReachable: boolean;
      backendReachable: boolean;
      onlineSttConfigured: boolean;
      onlineTtsAvailable: boolean;
    }
  ): Promise<CapabilityReport> {
    const { browserName, osName, isMobile, isAndroid, shortUa } = this.detectBrowserAndOs();
    const isSecureContext = typeof window === 'undefined' ? true : window.isSecureContext !== false;
    const getUserMediaSupported = typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);
    const mediaRecorderSupported = typeof window !== 'undefined' && 'MediaRecorder' in window;
    const supportedAudioMimeTypes = AudioManager.getSupportedMimeTypes();
    const audioContextSupported =
      typeof window !== 'undefined' &&
      Boolean(window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
    const speechRecognitionSupported =
      typeof window !== 'undefined' &&
      Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

    let micPermission: CapabilityReport['micPermission'] = 'unknown';
    if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
      try {
        const res = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        micPermission = res.state as CapabilityReport['micPermission'];
      } catch {
        micPermission = 'unavailable';
      }
    }

    let audioInputCount = 0;
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.enumerateDevices) {
      try {
        const devs = await navigator.mediaDevices.enumerateDevices();
        audioInputCount = devs.filter((d) => d.kind === 'audioinput').length;
      } catch {}
    }

    const voices =
      typeof window !== 'undefined' && 'speechSynthesis' in window
        ? window.speechSynthesis.getVoices()
        : [];
    const langInfo = getLanguageInfo(language);
    const matchingVoices = voices.filter(
      (v) =>
        v.lang.toLowerCase().startsWith(langInfo.code.toLowerCase()) ||
        v.name.toLowerCase().includes(langInfo.name.toLowerCase())
    );
    const localOfflineVoices = matchingVoices.filter((v) => v.localService);

    let storageQuotaBytes: number | null = null;
    let storageUsageBytes: number | null = null;
    if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
      try {
        const est = await navigator.storage.estimate();
        storageQuotaBytes = est.quota ?? null;
        storageUsageBytes = est.usage ?? null;
      } catch {}
    }

    const deviceMemoryGb =
      typeof navigator !== 'undefined' && typeof (navigator as any).deviceMemory === 'number'
        ? (navigator as any).deviceMemory
        : null;

    await offlineModelManager.syncPersistedState().catch(() => {});
    const readyModelId = offlineModelManager.isAnyModelCachedReady();
    const offlineModelReady = Boolean(readyModelId);

    let recommendedEngine: SpeechEngineId = 'text_only';
    if (!isSecureContext || !getUserMediaSupported) {
      recommendedEngine = 'text_only';
    } else if (opts.internetReachable) {
      if (speechRecognitionSupported) {
        recommendedEngine = 'browser_web_speech';
      } else if (opts.onlineSttConfigured && mediaRecorderSupported) {
        recommendedEngine = 'online_server_stt';
      } else if (offlineModelReady) {
        recommendedEngine = 'offline_whisper';
      }
    } else if (offlineModelReady) {
      recommendedEngine = 'offline_whisper';
    }

    return {
      checkedAt: new Date().toISOString(),
      browserName,
      osName,
      userAgentShort: shortUa,
      isMobile,
      isAndroid,
      isSecureContext,
      micPermission,
      hasAudioInputDevice: audioInputCount > 0 || getUserMediaSupported,
      audioInputCount,
      getUserMediaSupported,
      mediaRecorderSupported,
      supportedAudioMimeTypes,
      audioContextSupported,
      speechRecognitionSupported,
      localTtsVoicesCount: voices.length,
      matchingLanguageVoicesCount: matchingVoices.length,
      offlineTtsSupportedForLanguage: localOfflineVoices.length > 0,
      onlineTtsAvailable: opts.onlineTtsAvailable,
      onlineSttConfigured: opts.onlineSttConfigured,
      internetReachable: opts.internetReachable,
      backendReachable: opts.backendReachable,
      storageQuotaBytes,
      storageUsageBytes,
      deviceMemoryGb,
      offlineModelReady,
      offlineWorkerInitialized: offlineModelManager.isWorkerInitialized(),
      readyOfflineModelId: readyModelId,
      recommendedEngine
    };
  }
}

export const capabilityDetectionService = new CapabilityDetectionService();
