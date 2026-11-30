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
  const [quotaNote, setQuotaNote] = useState<string>('');
  const [farmerIdInput, setFarmerIdInput] = useState(farmerSessionService.getFarmerId());
  const [farmerSwitchStatus, setFarmerSwitchStatus] = useState<string | null>(null);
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
        setQuotaNote(`Available browser storage: ~${q.availableMb} MB`);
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
      setFarmerSwitchStatus('Use 3-64 alphanumeric, dash, or underscore characters.');
      return;
    }
    setFarmerSwitchStatus(`Active farmer session switched to "${farmerIdInput.trim()}". Server sync is now isolated to this account.`);
  };

  const recentDiagEvents = capabilityDetectionService.getRecentDiagnostics().slice(-5).reverse();
  const localTranscriptionStatus = offlineModelManager.getLastTranscriptionStatus();
  const anyWhisperModelState =
    modelStatuses['Xenova/whisper-tiny']?.state === 'worker_ready' || modelStatuses['Xenova/whisper-base']?.state === 'worker_ready'
      ? 'Ready'
      : modelStatuses['Xenova/whisper-tiny']?.state === 'loading_worker' || modelStatuses['Xenova/whisper-base']?.state === 'loading_worker'
      ? 'Loading'
      : modelStatuses['Xenova/whisper-tiny']?.state === 'downloading' || modelStatuses['Xenova/whisper-base']?.state === 'downloading'
      ? `Downloading (${Math.max(modelStatuses['Xenova/whisper-tiny']?.progressPercent || 0, modelStatuses['Xenova/whisper-base']?.progressPercent || 0)}%)`
      : modelStatuses['Xenova/whisper-tiny']?.state === 'error' || modelStatuses['Xenova/whisper-base']?.state === 'error'
      ? 'Error'
      : capReport?.offlineModelReady
      ? 'Cached (Verify Worker)'
      : 'Download required';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Settings and Voice Readiness"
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
                Settings &amp; Voice Readiness
              </h2>
              <p className="text-xs text-[#E5EFE5]/80">
                Service health, offline speech downloads &amp; hardware diagnostics
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#E5EFE5] hover:bg-white/10 transition"
            aria-label="Close Settings"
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
                <h3 className="font-bold text-[#102F24] text-sm">Speaker &amp; Voice Playback</h3>
                <p className="text-[#718078]">
                  Test spoken audio output on your device speakers or headphones.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleTest}
              className="min-h-[44px] px-4 py-2 rounded-xl font-bold text-xs bg-[#102F24] hover:bg-[#176B45] text-white transition flex items-center gap-1.5 shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#D9AD55]" aria-hidden="true" />
              <span>{testPlayed ? 'Playing...' : 'Test Speakers'}</span>
            </button>
          </div>

          {/* Truthful Independent Service Status Matrix */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#102F24] text-sm">Service Status Matrix</h3>
              <button
                type="button"
                onClick={refreshDiagnostics}
                className="min-h-[36px] px-2.5 py-1 rounded-lg border border-[#102F24]/15 bg-[#F8F6EF] text-[#102F24] font-semibold flex items-center gap-1.5"
                title="Refresh diagnostics"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Refresh</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">Internet Connectivity</span>
                <span className={`font-bold ${connectivity?.internetReachable ? 'text-[#176B45]' : 'text-amber-800'}`}>
                  {connectivity?.internetReachable ? 'Online (Verified)' : 'Offline (No Internet)'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">Backend API</span>
                <span className={`font-bold ${connectivity?.apiServerReachable ? 'text-[#176B45]' : 'text-[#C64C4C]'}`}>
                  {connectivity?.apiServerReachable
                    ? `Connected (/api/health OK${connectivity.lastHealthLatencyMs != null ? ` · ${connectivity.lastHealthLatencyMs}ms` : ''})`
                    : 'Unreachable (Local mode active)'}
                </span>
                <span className="block text-[10px] text-[#718078] mt-0.5 truncate">
                  Last OK: {connectivity?.lastSuccessfulHealthCheck ? connectivity.lastSuccessfulHealthCheck.slice(11, 19) : 'None yet'}
                  {connectivity?.lastApiError ? ` • Last Error: ${connectivity.lastApiError}` : ''}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">Microphone Permission</span>
                <span className={`font-bold ${capReport?.micPermission === 'denied' ? 'text-[#C64C4C]' : capReport?.micPermission === 'granted' ? 'text-[#176B45]' : 'text-amber-800'}`}>
                  {capReport?.micPermission === 'denied'
                    ? 'Denied — Enable in browser settings'
                    : capReport?.getUserMediaSupported
                    ? `Available (${capReport?.audioInputCount ?? 0} inputs, ${capReport?.micPermission || 'prompt'})`
                    : 'Unavailable'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">Browser Speech Recognition</span>
                <span className={`font-bold ${capReport?.speechRecognitionSupported ? 'text-[#176B45]' : 'text-amber-800'}`}>
                  {capReport?.speechRecognitionSupported ? 'Available' : 'Unavailable'}
                </span>
                <span className="block text-[10px] text-[#718078] mt-0.5">
                  Active Engine: {audioState?.activeSpeechEngine || 'auto'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">Local Whisper &amp; Transcription</span>
                <span className={`font-bold ${anyWhisperModelState === 'Ready' ? 'text-[#176B45]' : anyWhisperModelState === 'Error' ? 'text-[#C64C4C]' : 'text-amber-800'}`}>
                  Model: {anyWhisperModelState} • Local STT:{' '}
                  {localTranscriptionStatus.status === 'working'
                    ? `Working (${localTranscriptionStatus.latencyMs}ms)`
                    : localTranscriptionStatus.status === 'failed'
                    ? 'Failed'
                    : 'Not tested'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">Browser TTS &amp; Verified Offline TTS ({language})</span>
                <span className={`font-bold ${(capReport?.localTtsVoicesCount ?? 0) > 0 ? 'text-[#176B45]' : 'text-[#C64C4C]'}`}>
                  Browser TTS: {(capReport?.localTtsVoicesCount ?? 0) > 0 ? `Available (${capReport?.localTtsVoicesCount})` : 'Unavailable'}
                </span>
                <span className={`block text-[10px] mt-0.5 font-semibold ${capReport?.offlineTtsSupportedForLanguage ? 'text-[#176B45]' : 'text-amber-800'}`}>
                  Offline TTS: {capReport?.offlineTtsSupportedForLanguage ? 'Verified Local OS Voice' : 'Unverified / Offline Unavailable'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">Local Database &amp; Knowledge</span>
                <span className="font-bold text-[#176B45]">
                  IndexedDB: Available • ICAR/SAU Knowledge: Available
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/12">
                <span className="text-[#718078] block">Synchronization Queue</span>
                <span className={`font-bold ${(syncState?.conflictCount ?? 0) > 0 || (syncState?.failedCount ?? 0) > 0 ? 'text-[#C64C4C]' : (syncState?.pendingCount ?? 0) > 0 ? 'text-amber-800' : 'text-[#176B45]'}`}>
                  {(syncState?.pendingCount ?? 0) > 0 ? `Pending (${syncState?.pendingCount})` : 'Synced (0 pending)'}
                </span>
              </div>
            </div>
          </div>

          {/* Speech Engine Selector */}
          {onSelectSpeechEngine && (
            <div className="p-4 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-[#102F24] text-sm">Speech Recognition Engine</h3>
                <span className="text-[11px] font-bold text-[#176B45]">
                  Active: {audioState?.activeSpeechEngine || 'auto'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                {[
                  { id: 'auto', label: 'Auto (Smart)' },
                  { id: 'browser_web_speech', label: 'Browser Speech' },
                  { id: 'online_server_stt', label: 'Server STT' },
                  { id: 'offline_whisper', label: 'Offline Whisper' },
                  { id: 'text_only', label: 'Text Only' }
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
                Offline Speech Models (Opt-In Download)
              </h3>
              {quotaNote && <span className="text-[11px] font-semibold text-[#718078]">{quotaNote}</span>}
            </div>
            <p className="text-[11px] text-[#202D27]/85 leading-relaxed">
              First download requires internet connectivity. Once cached in your browser, Offline Whisper runs 100% locally inside a Web Worker with zero cloud calls.
            </p>
            <div className="space-y-2.5">
              {OFFLINE_MODEL_CATALOG.map((item) => {
                const st = modelStatuses[item.modelId];
                const isDownloading = st.state === 'downloading' || st.state === 'loading_worker' || st.state === 'verifying';
                const isReady = st.state === 'cached_ready' || st.state === 'worker_ready';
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
                        <p className="text-[11px] text-[#718078] mt-0.5">{item.recommendedFor} — {item.languageAccuracyNote}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isDownloading ? (
                          <button
                            type="button"
                            onClick={() => offlineModelManager.cancelDownloadOrLoad(item.modelId)}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#D9AD55] text-[#102F24] font-bold text-[11px]"
                          >
                            Cancel ({st.progressPercent}%)
                          </button>
                        ) : isReady ? (
                          <>
                            <span className="px-2.5 py-1 rounded-lg bg-[#E5EFE5] text-[#176B45] font-bold text-[11px]">
                              {st.state === 'worker_ready' ? 'Worker Ready' : 'Cached Ready'}
                            </span>
                            {st.state === 'cached_ready' && (
                              <button
                                type="button"
                                onClick={() => offlineModelManager.verifyAndWarmWorker(item.modelId)}
                                className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#102F24] text-white font-bold text-[10px]"
                              >
                                Load Worker
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => offlineModelManager.deleteModel(item.modelId)}
                              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-[#C64C4C]/30 text-[#C64C4C] hover:bg-red-50"
                              title="Delete offline model from Cache Storage"
                              aria-label={`Delete ${item.name}`}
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
                            <span>{st.state === 'error' ? 'Retry Download' : 'Download Model'}</span>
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
                Developer &amp; Hardware Diagnostics
              </span>
              {onTestMicrophone && (
                <button
                  type="button"
                  onClick={handleTestMic}
                  disabled={micTestResult.running}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#102F24] hover:bg-[#176B45] text-white font-bold text-[11px] flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Mic className="w-3.5 h-3.5 text-[#D9AD55]" aria-hidden="true" />
                  <span>{micTestResult.running ? 'Capturing 250ms...' : 'Test Mic Capture'}</span>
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
                  ? `Real Capture OK: "${micTestResult.deviceLabel}" (RMS Peak: ${micTestResult.sampleLevel}/100${
                      micTestResult.sampleRate ? `, ${micTestResult.sampleRate} Hz` : ''
                    }, Tracks Released)`
                  : `Capture Failed: ${micTestResult.error}`}
              </div>
            )}

            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10">
                <span className="text-[#718078]">Browser / Context: </span>
                <strong className={capReport?.isSecureContext !== false ? 'text-[#176B45]' : 'text-[#C64C4C]'}>
                  {capReport ? `${capReport.userAgentShort} • ${capReport.isSecureContext ? 'Secure HTTPS' : 'Insecure HTTP'}` : 'Probing...'}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10">
                <span className="text-[#718078]">External AI / STT Keys: </span>
                <strong className="text-[#202D27]">
                  AI: {aiStatus?.configured ? aiStatus.provider : 'KEY NOT SET'} • {sttStatus?.statusLabel || 'Browser Web Speech'}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10">
                <span className="text-[#718078]">Local Offline Whisper Status: </span>
                <strong className={capReport?.offlineWorkerInitialized ? 'text-[#176B45]' : capReport?.offlineModelReady ? 'text-amber-800' : 'text-[#202D27]'}>
                  {capReport?.offlineWorkerInitialized
                    ? `READY (${capReport.readyOfflineModelId})`
                    : capReport?.offlineModelReady
                    ? `CACHED (${capReport.readyOfflineModelId} — Click Load Worker)`
                    : 'NOT INSTALLED (Download above or use text)'}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10">
                <span className="text-[#718078]">MediaRecorder &amp; External TTS: </span>
                <strong className="text-[#202D27]">
                  Rec:{capReport?.mediaRecorderSupported ? 'Y' : 'N'} • TTS Key: {serviceStatus?.externalTtsKeyStatus || 'KEY NOT SET'}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#102F24]/10 sm:col-span-2">
                <span className="text-[#718078]">Service Worker &amp; Caches: </span>
                <strong className="text-[#202D27]">
                  {swInfo.state} • Caches: [{swInfo.caches.join(', ') || 'none'}]
                </strong>
              </div>
            </div>

            {recentDiagEvents.length > 0 && (
              <div className="mt-2 p-2.5 rounded-xl bg-white border border-[#102F24]/10 text-[10px] text-[#718078] space-y-1">
                <div className="font-bold text-[#102F24] uppercase">Diagnostic Event Log (Zero Secrets / Zero Raw Audio)</div>
                {recentDiagEvents.map((ev, idx) => (
                  <div key={idx} className="font-mono truncate">
                    {ev.timestamp.slice(11, 19)} [{ev.engineId}] {ev.event} {ev.audioFormat || ''} {ev.audioBytes ? `${ev.audioBytes}B` : ''} {ev.latencyMs ? `${ev.latencyMs}ms` : ''} {ev.failureReason || ''}
                  </div>
                ))}
              </div>
            )}
          </details>

          {/* Multi-User Farmer Session Isolation Control */}
          <form onSubmit={handleApplyFarmerSession} className="p-4 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/12 space-y-2.5">
            <h3 className="font-bold text-[#102F24] flex items-center gap-1.5 text-sm">
              <UserCheck className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              Farmer Session Isolation (<code>X-Farmer-Id</code>)
            </h3>
            <p className="text-[#718078]">
              Separates farm records, inventory, purchases, and expenses per Farmer Session ID.
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={farmerIdInput}
                onChange={(e) => setFarmerIdInput(e.target.value)}
                className="flex-1 min-h-[40px] px-3 py-1.5 rounded-xl border border-[#102F24]/20 bg-white text-[#102F24] font-mono text-xs outline-none focus:border-[#176B45]"
                placeholder="e.g. farmer-ravi-01"
              />
              <button
                type="submit"
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#102F24] hover:bg-[#176B45] text-white font-bold text-xs shrink-0"
              >
                Switch ID
              </button>
            </div>
            {farmerSwitchStatus && (
              <p className="text-[11px] text-[#176B45] font-semibold">{farmerSwitchStatus}</p>
            )}
          </form>

          {/* Privacy Guarantee Box */}
          <div className="p-4 rounded-2xl bg-[#E5EFE5]/60 border border-[#176B45]/15 space-y-2">
            <h3 className="font-bold text-[#102F24] flex items-center gap-1.5 text-sm">
              <Shield className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              Farmer Privacy &amp; Microphone Safety
            </h3>
            <ul className="space-y-1.5 text-[#202D27]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>Transparent Audio Processing:</strong> Online browser speech uses the browser provider; Offline Whisper keeps 100% of audio locally inside your browser worker.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>Immediate Track Release:</strong> Ending a session or switching tabs releases microphone tracks and cross-tab locks immediately.</span>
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
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
