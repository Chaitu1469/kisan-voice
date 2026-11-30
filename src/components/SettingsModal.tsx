import React, { useEffect, useState } from 'react';
import {
  X,
  Settings,
  Shield,
  Volume2,
  CheckCircle2,
  Play,
  UserCheck,
  Mic,
  Cpu,
  Download,
  Trash2,
  RefreshCw,
  HardDrive
} from 'lucide-react';
import {
  AudioState,
  CapabilityReport,
  ConnectivityState,
  LanguageCode,
  OfflineModelId,
  OfflineModelStatus,
  SpeechEngineId,
  SyncStateSummary
} from '../types';
import { farmerSessionService } from '../services/session/farmerSessionService';
import { OFFLINE_MODEL_CATALOG, offlineModelManager } from '../services/speech/offlineModelManager';
import { capabilityDetectionService } from '../services/speech/capabilityDetectionService';
import { getLanguageInfo } from '../data/languages';
import { t, formatLocaleTime } from '../i18n/translations';

interface SettingsModalProps {
  language: LanguageCode;
  connectivity?: ConnectivityState;
  syncState?: SyncStateSummary;
  audioState?: AudioState;
  onTestSpeakers: () => void;
  onTestMicrophone?: () => Promise<{
    ok: boolean;
    deviceLabel: string;
    sampleLevel: number;
    sampleRate?: number;
    trackState?: string;
    error?: string;
  }>;
  onProbeCapabilities?: () => Promise<CapabilityReport | null>;
  onSelectSpeechEngine?: (engine: SpeechEngineId | 'auto') => Promise<void> | void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  language,
  connectivity,
  syncState,
  audioState,
  onTestSpeakers,
  onTestMicrophone,
  onProbeCapabilities,
  onSelectSpeechEngine,
  onClose
}) => {
  const [testPlayed, setTestPlayed] = useState(false);
  const [micTestResult, setMicTestResult] = useState<{
    running: boolean;
    ok?: boolean;
    deviceLabel?: string;
    sampleLevel?: number;
    sampleRate?: number;
    error?: string;
  }>({ running: false });
  const [capReport, setCapReport] = useState<CapabilityReport | null>(null);
  const [swInfo, setSwInfo] = useState<{ state: string; caches: string[] }>({ state: 'checking', caches: [] });
  const [modelStatuses, setModelStatuses] = useState<Record<OfflineModelId, OfflineModelStatus>>({
    'Xenova/whisper-tiny': offlineModelManager.getStatus('Xenova/whisper-tiny'),
    'Xenova/whisper-base': offlineModelManager.getStatus('Xenova/whisper-base')
  });
  const [availableStorageMb, setAvailableStorageMb] = useState<number | null>(null);
  const [farmerIdInput, setFarmerIdInput] = useState(farmerSessionService.getFarmerId());
  const [farmerSwitchStatus, setFarmerSwitchStatus] = useState<{ type: 'invalid' | 'ok'; id?: string } | null>(null);
  const [serviceStatus, setServiceStatus] = useState<{
    externalTtsKeyStatus: string;
    storageMode: string;
    persistent: boolean;
    databaseUrlConfigured: boolean;
  } | null>(null);
  const [aiStatus, setAiStatus] = useState<{
    configured: boolean;
    provider: string | null;
    statusLabel: string;
  } | null>(null);
  const [sttStatus, setSttStatus] = useState<{
    serverSttConfigured: boolean;
    localServerModelAvailable?: boolean;
    statusLabel: string;
  } | null>(null);

  const langInfo = getLanguageInfo(language);

  const refreshDiagnostics = async () => {
    const headers = farmerSessionService.getHeaders();
    const fetchWithTimeout = (url: string) => {
      const controller = new AbortController();
      const tid = window.setTimeout(() => controller.abort(), 5000);
      return fetch(url, { headers, cache: 'no-store', signal: controller.signal })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .finally(() => window.clearTimeout(tid));
    };
    fetchWithTimeout('/api/storage/status').then((d) => d && setServiceStatus(d));
    fetchWithTimeout('/api/ai/status').then((d) => d && setAiStatus(d));
    fetchWithTimeout('/api/stt/status').then((d) => d && setSttStatus(d));

    if (onProbeCapabilities) {
      onProbeCapabilities().then((rep) => rep && setCapReport(rep)).catch(() => {});
    }

    offlineModelManager.checkStorageQuota('Xenova/whisper-tiny').then((q) => {
      if (q.availableMb !== null) {
        setAvailableStorageMb(q.availableMb);
      }
    });

    try {
      let state = 'unsupported';
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        state = reg?.active ? `active (${reg.active.state})` : 'not registered';
      }
      const cacheKeys = typeof caches !== 'undefined' ? await caches.keys() : [];
      setSwInfo({ state, caches: cacheKeys });
    } catch {
      setSwInfo({ state: 'unavailable', caches: [] });
    }
  };

  useEffect(() => {
    refreshDiagnostics();
    const unsub = offlineModelManager.subscribe((updated) => {
      setModelStatuses((prev) => ({ ...prev, [updated.modelId]: updated }));
    });
    return unsub;
  }, [language]);

  const handleTest = () => {
    onTestSpeakers();
    setTestPlayed(true);
    setTimeout(() => setTestPlayed(false), 2000);
  };

  const handleTestMic = async () => {
    if (!onTestMicrophone) return;
    setMicTestResult({ running: true });
    const res = await onTestMicrophone();
    setMicTestResult({ running: false, ...res });
    refreshDiagnostics();
  };

  const handleApplyFarmerSession = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = farmerSessionService.setFarmerId(farmerIdInput);
    if (!ok) {
      setFarmerSwitchStatus({ type: 'invalid' });
      return;
    }
    setFarmerSwitchStatus({ type: 'ok', id: farmerIdInput.trim() });
  };

  const recentDiagEvents = capabilityDetectionService.getRecentDiagnostics().slice(-5).reverse();
  const localTranscriptionStatus = offlineModelManager.getLastTranscriptionStatus();

  const tinyState = modelStatuses['Xenova/whisper-tiny']?.state;
  const baseState = modelStatuses['Xenova/whisper-base']?.state;
  const anyWhisperReady = tinyState === 'worker_ready' || baseState === 'worker_ready';
  const anyWhisperError = tinyState === 'error' || baseState === 'error';

  const anyWhisperModelLabel = anyWhisperReady
    ? t(language, 'settings.modelStateReady')
    : tinyState === 'loading_worker' || baseState === 'loading_worker'
    ? t(language, 'settings.modelStateLoading')
    : tinyState === 'downloading' || baseState === 'downloading'
    ? t(language, 'settings.modelStateDownloading', {
        percent: Math.max(
          modelStatuses['Xenova/whisper-tiny']?.progressPercent || 0,
          modelStatuses['Xenova/whisper-base']?.progressPercent || 0
        )
      })
    : anyWhisperError
    ? t(language, 'settings.modelStateError')
    : capReport?.offlineModelReady
    ? t(language, 'settings.modelStateCached')
    : t(language, 'settings.modelStateDownloadReq');

  const activeEngineLabel = (() => {
    const eng = audioState?.activeSpeechEngine;
    if (eng === 'offline_whisper') return t(language, 'settings.engWhisper');
    if (eng === 'online_server_stt') return t(language, 'settings.engServer');
    if (eng === 'browser_web_speech') return t(language, 'settings.engBrowser');
    if (eng === 'text_only') return t(language, 'settings.engTextOnly');
    return t(language, 'settings.engAuto');
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={t(language, 'settings.title')}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-[#102F24]/15 overflow-hidden">
        {/* Header */}
        <div className="bg-[#102F24] text-white p-4 px-5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-white/10 text-[#D9AD55] border border-white/15">
              <Settings className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white">
                {t(language, 'settings.title')}
              </h2>
              <p className="text-xs text-[#E5EFE5]/80">
                {t(language, 'settings.subtitle')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#E5EFE5] hover:bg-white/10 transition"
            aria-label={t(language, 'settings.closeAria')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs">
          {/* Speaker Sound Test Card */}
          <div className="p-4 rounded-2xl bg-[#E5EFE5]/75 border border-[#176B45]/20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-[#176B45] text-white shrink-0">
                <Volume2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-[#102F24] text-sm">{t(language, 'settings.speakerTitle')}</h3>
                <p className="text-[#718078]">{t(language, 'settings.speakerDesc')}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleTest}
              className="min-h-[44px] px-4 py-2 rounded-xl font-bold text-xs bg-[#102F24] hover:bg-[#176B45] text-white transition flex items-center gap-1.5 shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#D9AD55]" aria-hidden="true" />
              <span>{testPlayed ? t(language, 'settings.playing') : t(language, 'settings.testSpeakers')}</span>
            </button>
          </div>

          {/* Truthful Independent Service Status Matrix */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#102F24] text-sm">{t(language, 'settings.matrixTitle')}</h3>
              <button
                type="button"
                onClick={refreshDiagnostics}
                className="min-h-[36px] px-2.5 py-1 rounded-lg border border-[#102F24]/15 bg-[#F8F6EF] text-[#102F24] font-semibold flex items-center gap-1.5"
                title={t(language, 'settings.refresh')}
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t(language, 'settings.refresh')}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">{t(language, 'settings.internetConn')}</span>
                <span className={`font-bold ${connectivity?.internetReachable ? 'text-[#176B45]' : 'text-amber-800'}`}>
                  {connectivity?.internetReachable
                    ? t(language, 'settings.internetOnline')
                    : t(language, 'settings.internetOffline')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">{t(language, 'settings.backendApi')}</span>
                <span className={`font-bold ${connectivity?.apiServerReachable ? 'text-[#176B45]' : 'text-[#C64C4C]'}`}>
                  {connectivity?.apiServerReachable
                    ? t(language, 'settings.backendConnected', {
                        latency:
                          connectivity.lastHealthLatencyMs != null
                            ? ` · ${connectivity.lastHealthLatencyMs}ms`
                            : ''
                      })
                    : t(language, 'settings.backendUnreachable')}
                </span>
                <span className="block text-[10px] text-[#718078] mt-0.5 truncate">
                  {t(language, 'settings.lastOk')}{' '}
                  {connectivity?.lastSuccessfulHealthCheck
                    ? formatLocaleTime(Date.parse(connectivity.lastSuccessfulHealthCheck), language)
                    : t(language, 'settings.noneYet')}
                  {connectivity?.lastApiError ? ` • ${t(language, 'settings.lastError')} ${connectivity.lastApiError}` : ''}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">{t(language, 'settings.micPerm')}</span>
                <span
                  className={`font-bold ${
                    capReport?.micPermission === 'denied'
                      ? 'text-[#C64C4C]'
                      : capReport?.micPermission === 'granted'
                      ? 'text-[#176B45]'
                      : 'text-amber-800'
                  }`}
                >
                  {capReport?.micPermission === 'denied'
                    ? t(language, 'settings.micDenied')
                    : capReport?.getUserMediaSupported
                    ? t(language, 'settings.micAvail', {
                        count: capReport?.audioInputCount ?? 0,
                        state: capReport?.micPermission || 'prompt'
                      })
                    : t(language, 'settings.unavailable')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">{t(language, 'settings.browserSpeechRec')}</span>
                <span className={`font-bold ${capReport?.speechRecognitionSupported ? 'text-[#176B45]' : 'text-amber-800'}`}>
                  {capReport?.speechRecognitionSupported
                    ? t(language, 'settings.available')
                    : t(language, 'settings.unavailable')}
                </span>
                <span className="block text-[10px] text-[#718078] mt-0.5">
                  {t(language, 'settings.activeEngine')} {activeEngineLabel}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">{t(language, 'settings.localWhisperLabel')}</span>
                <span
                  className={`font-bold ${
                    anyWhisperReady
                      ? 'text-[#176B45]'
                      : anyWhisperError
                      ? 'text-[#C64C4C]'
                      : 'text-amber-800'
                  }`}
                >
                  {t(language, 'settings.modelPrefix')} {anyWhisperModelLabel} • {t(language, 'settings.localSttPrefix')}{' '}
                  {localTranscriptionStatus.status === 'working'
                    ? t(language, 'settings.localSttWorking', { latency: localTranscriptionStatus.latencyMs })
                    : localTranscriptionStatus.status === 'failed'
                    ? t(language, 'settings.localSttFailed')
                    : t(language, 'settings.localSttNotTested')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">
                  {t(language, 'settings.browserTtsHeader', { language: langInfo.nativeName })}
                </span>
                <span className={`font-bold ${(capReport?.localTtsVoicesCount ?? 0) > 0 ? 'text-[#176B45]' : 'text-[#C64C4C]'}`}>
                  {(capReport?.localTtsVoicesCount ?? 0) > 0
                    ? t(language, 'settings.browserTtsAvail', { count: capReport?.localTtsVoicesCount })
                    : t(language, 'settings.browserTtsUnavail')}
                </span>
                <span
                  className={`block text-[10px] mt-0.5 font-semibold ${
                    capReport?.offlineTtsSupportedForLanguage ? 'text-[#176B45]' : 'text-amber-800'
                  }`}
                >
                  {capReport?.offlineTtsSupportedForLanguage
                    ? t(language, 'settings.offlineTtsVerified')
                    : t(language, 'settings.offlineTtsUnverified')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">{t(language, 'settings.localDbHeader')}</span>
                <span className="font-bold text-[#176B45]">
                  {t(language, 'settings.localDbStatus')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">{t(language, 'settings.syncQueueHeader')}</span>
                <span
                  className={`font-bold ${
                    (syncState?.conflictCount ?? 0) > 0 || (syncState?.failedCount ?? 0) > 0
                      ? 'text-[#C64C4C]'
                      : (syncState?.pendingCount ?? 0) > 0
                      ? 'text-amber-800'
                      : 'text-[#176B45]'
                  }`}
                >
                  {(syncState?.pendingCount ?? 0) > 0
                    ? t(language, 'settings.syncPendingVal', { count: syncState?.pendingCount })
                    : t(language, 'settings.syncDoneVal')}
                </span>
              </div>
            </div>
          </div>

          {/* Speech Engine Selector */}
          {onSelectSpeechEngine && (
            <div className="p-4 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-[#102F24] text-sm">{t(language, 'settings.speechEngineTitle')}</h3>
                <span className="text-[11px] font-bold text-[#176B45]">
                  {t(language, 'settings.activeLabel')} {activeEngineLabel}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                {[
                  { id: 'auto', label: t(language, 'settings.engAuto') },
                  { id: 'browser_web_speech', label: t(language, 'settings.engBrowser') },
                  { id: 'online_server_stt', label: t(language, 'settings.engServer') },
                  { id: 'offline_whisper', label: t(language, 'settings.engWhisper') },
                  { id: 'text_only', label: t(language, 'settings.engTextOnly') }
                ].map((opt) => {
                  const selected = (audioState?.preferredSpeechEngine || 'auto') === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => onSelectSpeechEngine(opt.id as SpeechEngineId | 'auto')}
                      className={`min-h-[40px] px-2.5 py-1.5 rounded-xl font-bold text-[11px] border transition ${
                        selected
                          ? 'bg-[#102F24] text-white border-[#102F24]'
                          : 'bg-white text-[#202D27] border-[#102F24]/15 hover:bg-[#E5EFE5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Opt-In Offline Whisper Model Storage & Download Manager */}
          <div className="p-4 rounded-2xl bg-[#E5EFE5]/55 border border-[#176B45]/20 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-[#102F24] text-sm flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                <span>{t(language, 'settings.offlineModelsTitle')}</span>
              </h3>
              {availableStorageMb !== null && (
                <span className="text-[11px] font-semibold text-[#718078]">
                  {t(language, 'settings.quotaNote', { mb: availableStorageMb })}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#202D27]/85 leading-relaxed">
              {t(language, 'settings.offlineModelsDesc')}
            </p>
            <div className="space-y-2.5">
              {OFFLINE_MODEL_CATALOG.map((item) => {
                const st = modelStatuses[item.modelId];
                const isDownloading =
                  st.state === 'downloading' || st.state === 'loading_worker' || st.state === 'verifying';
                const isReady = st.state === 'cached_ready' || st.state === 'worker_ready';
                const recText =
                  item.modelId === 'Xenova/whisper-tiny'
                    ? t(language, 'settings.whisperTinyRec')
                    : t(language, 'settings.whisperBaseRec');
                const noteText =
                  item.modelId === 'Xenova/whisper-tiny'
                    ? t(language, 'settings.whisperTinyNote')
                    : t(language, 'settings.whisperBaseNote');

                return (
                  <div key={item.modelId} className="p-3 rounded-xl bg-white border border-[#102F24]/12 space-y-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-[#102F24] flex flex-wrap items-center gap-2">
                          <span>{item.name}</span>
                          <span className="px-2 py-0.5 rounded-full bg-[#F8F6EF] border border-[#102F24]/10 text-[#718078] text-[10px] font-semibold">
                            ~{item.approxSizeMb} MB • {item.ramRequirementMb} MB RAM
                          </span>
                        </div>
                        <p className="text-[11px] text-[#718078] mt-0.5">
                          {recText} — {noteText}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isDownloading ? (
                          <button
                            type="button"
                            onClick={() => offlineModelManager.cancelDownloadOrLoad(item.modelId)}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#D9AD55] text-[#102F24] font-bold text-[11px]"
                          >
                            {t(language, 'settings.cancelPct', { percent: st.progressPercent })}
                          </button>
                        ) : isReady ? (
                          <>
                            <span className="px-2.5 py-1 rounded-lg bg-[#E5EFE5] text-[#176B45] font-bold text-[11px]">
                              {st.state === 'worker_ready'
                                ? t(language, 'settings.workerReady')
                                : t(language, 'settings.cachedReady')}
                            </span>
                            {st.state === 'cached_ready' && (
                              <button
                                type="button"
                                onClick={() => offlineModelManager.verifyAndWarmWorker(item.modelId)}
                                className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#102F24] text-white font-bold text-[10px]"
                              >
                                {t(language, 'settings.loadWorker')}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => offlineModelManager.deleteModel(item.modelId)}
                              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-[#C64C4C]/30 text-[#C64C4C] hover:bg-red-50"
                              title={t(language, 'settings.deleteModelTitle')}
                              aria-label={t(language, 'settings.deleteModelAria', { name: item.name })}
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => offlineModelManager.downloadAndLoadModel(item.modelId)}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#176B45] hover:bg-[#102F24] text-white font-bold text-[11px] flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {st.state === 'error'
                                ? t(language, 'settings.retryDownload')
                                : t(language, 'settings.downloadModel')}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                    {isDownloading && (
                      <div className="w-full h-2 bg-[#E5EFE5] rounded-full overflow-hidden">
                        <div className="h-full bg-[#176B45] transition-all" style={{ width: `${st.progressPercent}%` }} />
                      </div>
                    )}
                    {st.errorMessage && (
                      <p className="text-[11px] text-[#C64C4C] font-semibold">{st.errorMessage}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Expandable Developer & Hardware Diagnostics */}
          <details open className="p-4 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 space-y-3">
            <summary className="cursor-pointer font-bold text-[#102F24] flex flex-wrap items-center justify-between gap-2 text-sm select-none">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                <span>{t(language, 'settings.diagTitle')}</span>
              </span>
              {onTestMicrophone && (
                <button
                  type="button"
                  onClick={handleTestMic}
                  disabled={micTestResult.running}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#102F24] hover:bg-[#176B45] text-white font-bold text-[11px] flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Mic className="w-3.5 h-3.5 text-[#D9AD55]" aria-hidden="true" />
                  <span>
                    {micTestResult.running
                      ? t(language, 'settings.capturingMic')
                      : t(language, 'settings.testMicCapture')}
                  </span>
                </button>
              )}
            </summary>

            {micTestResult.ok !== undefined && (
              <div
                className={`mt-2 p-2.5 rounded-xl border text-[11px] font-medium ${
                  micTestResult.ok
                    ? 'bg-[#E5EFE5] border-[#176B45]/25 text-[#102F24]'
                    : 'bg-red-50 border-[#C64C4C]/30 text-[#C64C4C]'
                }`}
              >
                {micTestResult.ok
                  ? t(language, 'settings.realCaptureOk', {
                      device: micTestResult.deviceLabel,
                      level: micTestResult.sampleLevel,
                      rate: micTestResult.sampleRate ? `, ${micTestResult.sampleRate} Hz` : ''
                    })
                  : t(language, 'settings.captureFailed', { error: micTestResult.error })}
              </div>
            )}

            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10">
                <span className="text-[#718078]">{t(language, 'settings.browserCtxLabel')} </span>
                <strong className={capReport?.isSecureContext !== false ? 'text-[#176B45]' : 'text-[#C64C4C]'}>
                  {capReport
                    ? `${capReport.userAgentShort} • ${
                        capReport.isSecureContext
                          ? t(language, 'settings.secureHttps')
                          : t(language, 'settings.insecureHttp')
                      }`
                    : t(language, 'settings.probing')}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10">
                <span className="text-[#718078]">{t(language, 'settings.externalKeysLabel')} </span>
                <strong className="text-[#202D27]">
                  AI: {aiStatus?.configured ? aiStatus.provider : t(language, 'settings.keyNotSet')} •{' '}
                  {sttStatus?.statusLabel || t(language, 'settings.engBrowser')}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10">
                <span className="text-[#718078]">{t(language, 'settings.localWhisperStatusLabel')} </span>
                <strong
                  className={
                    capReport?.offlineWorkerInitialized
                      ? 'text-[#176B45]'
                      : capReport?.offlineModelReady
                      ? 'text-amber-800'
                      : 'text-[#202D27]'
                  }
                >
                  {capReport?.offlineWorkerInitialized
                    ? t(language, 'settings.whisperDiagReady', { modelId: capReport.readyOfflineModelId })
                    : capReport?.offlineModelReady
                    ? t(language, 'settings.whisperDiagCached', { modelId: capReport.readyOfflineModelId })
                    : t(language, 'settings.whisperDiagNotInstalled')}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10">
                <span className="text-[#718078]">{t(language, 'settings.mediaRecLabel')} </span>
                <strong className="text-[#202D27]">
                  Rec:{capReport?.mediaRecorderSupported ? 'Y' : 'N'} • TTS Key:{' '}
                  {serviceStatus?.externalTtsKeyStatus || t(language, 'settings.keyNotSet')}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10 sm:col-span-2">
                <span className="text-[#718078]">{t(language, 'settings.swCachesLabel')} </span>
                <strong className="text-[#202D27]">
                  {swInfo.state} • Caches: [{swInfo.caches.join(', ') || 'none'}]
                </strong>
              </div>
            </div>

            {recentDiagEvents.length > 0 && (
              <div className="mt-2 p-2.5 rounded-xl bg-white border border-[#102F24]/10 text-[10px] text-[#718078] space-y-1">
                <div className="font-bold text-[#102F24] uppercase">{t(language, 'settings.diagLogHeading')}</div>
                {recentDiagEvents.map((ev, idx) => (
                  <div key={idx} className="font-mono truncate">
                    {ev.timestamp.slice(11, 19)} [{ev.engineId}] {ev.event} {ev.audioFormat || ''}{' '}
                    {ev.audioBytes ? `${ev.audioBytes}B` : ''} {ev.latencyMs ? `${ev.latencyMs}ms` : ''}{' '}
                    {ev.failureReason || ''}
                  </div>
                ))}
              </div>
            )}
          </details>

          {/* Multi-User Farmer Session Isolation Control */}
          <form onSubmit={handleApplyFarmerSession} className="p-4 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 space-y-2.5">
            <h3 className="font-bold text-[#102F24] flex items-center gap-1.5 text-sm">
              <UserCheck className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              <span>
                {t(language, 'settings.sessionTitle')} (<code>X-Farmer-Id</code>)
              </span>
            </h3>
            <p className="text-[#718078]">{t(language, 'settings.sessionDesc')}</p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={farmerIdInput}
                onChange={(e) => setFarmerIdInput(e.target.value)}
                className="flex-1 min-h-[40px] px-3 py-1.5 rounded-xl border border-[#102F24]/20 bg-white text-[#102F24] font-mono text-xs outline-none focus:border-[#176B45]"
                placeholder={t(language, 'settings.sessionPlaceholder')}
              />
              <button
                type="submit"
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#102F24] hover:bg-[#176B45] text-white font-bold text-xs shrink-0"
              >
                {t(language, 'settings.switchId')}
              </button>
            </div>
            {farmerSwitchStatus && (
              <p className={`text-[11px] font-semibold ${farmerSwitchStatus.type === 'invalid' ? 'text-[#C64C4C]' : 'text-[#176B45]'}`}>
                {farmerSwitchStatus.type === 'invalid'
                  ? t(language, 'settings.invalidFarmerId')
                  : t(language, 'settings.switchedFarmerId', { id: farmerSwitchStatus.id })}
              </p>
            )}
          </form>

          {/* Privacy Guarantee Box */}
          <div className="p-4 rounded-2xl bg-[#E5EFE5]/60 border border-[#176B45]/15 space-y-2">
            <h3 className="font-bold text-[#102F24] flex items-center gap-1.5 text-sm">
              <Shield className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              <span>{t(language, 'settings.privacyTitle')}</span>
            </h3>
            <ul className="space-y-1.5 text-[#202D27]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>{t(language, 'settings.privacyItem1Title')}</strong> {t(language, 'settings.privacyItem1Body')}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>{t(language, 'settings.privacyItem2Title')}</strong> {t(language, 'settings.privacyItem2Body')}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#F8F6EF] border-t border-[#102F24]/10 p-3 px-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 bg-[#102F24] hover:bg-[#176B45] text-white rounded-xl font-bold text-xs"
          >
            {t(language, 'settings.closeBtn')}
          </button>
        </div>
      </div>
    </div>
  );
};
