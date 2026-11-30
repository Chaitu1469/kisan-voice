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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-emerald-900/15 overflow-hidden">
        {/* Header */}
        <div className="bg-[#f7faf5] border-b border-emerald-900/10 p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
              <Settings className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-emerald-950 font-serif">
                Voice Readiness, Offline Models &amp; Diagnostics
              </h2>
              <p className="text-xs text-stone-600">
                Online + Offline Speech Engine control, hardware capture verification, and farmer session isolation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
          {/* Speaker Sound Test Card */}
          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-600 text-white shrink-0">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-emerald-950 text-sm">Speaker &amp; Audio Output Test</h3>
                <p className="text-stone-600">
                  Verify that sound plays clearly through your device speakers or headphones.
                </p>
              </div>
            </div>
            <button
              onClick={handleTest}
              className={`px-3.5 py-2 rounded-xl font-bold text-xs shadow-xs transition flex items-center gap-1.5 shrink-0 ${
                testPlayed
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-800 hover:bg-emerald-900 text-white'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{testPlayed ? 'Playing...' : 'Test Speakers'}</span>
            </button>
          </div>

          {/* Speech Engine Selector */}
          {onSelectSpeechEngine && (
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-emerald-950 text-sm">Speech Recognition Engine Selection</h3>
                <span className="text-[11px] font-bold text-emerald-800">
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
                      key={opt.id}
                      onClick={() => onSelectSpeechEngine(opt.id as SpeechEngineId | 'auto')}
                      className={`px-2.5 py-1.5 rounded-lg font-bold text-[11px] border transition ${
                        selected
                          ? 'bg-emerald-800 text-white border-emerald-900'
                          : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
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
          <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-900/15 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-emerald-950 text-sm flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 text-emerald-700" />
                Offline Speech Recognition Models (Opt-In Download)
              </h3>
              {quotaNote && <span className="text-[11px] font-semibold text-stone-600">{quotaNote}</span>}
            </div>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              Offline speech runs inside a background Web Worker using ONNX WebAssembly and cached Whisper models. Nothing downloads automatically until you click <strong>Download</strong>.
            </p>
            <div className="space-y-2.5">
              {OFFLINE_MODEL_CATALOG.map((item) => {
                const st = modelStatuses[item.modelId];
                const isDownloading = st.state === 'downloading' || st.state === 'loading_worker' || st.state === 'verifying';
                const isReady = st.state === 'cached_ready' || st.state === 'worker_ready';
                return (
                  <div key={item.modelId} className="p-3 rounded-xl bg-white border border-stone-200 space-y-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-emerald-950 flex items-center gap-2">
                          <span>{item.name}</span>
                          <span className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700 text-[10px] font-semibold">
                            ~{item.approxSizeMb} MB • {item.ramRequirementMb} MB RAM
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-600 mt-0.5">{item.recommendedFor} — {item.languageAccuracyNote}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isDownloading ? (
                          <button
                            onClick={() => offlineModelManager.cancelDownloadOrLoad(item.modelId)}
                            className="px-2.5 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-[11px]"
                          >
                            Cancel ({st.progressPercent}%)
                          </button>
                        ) : isReady ? (
                          <>
                            <span className="px-2 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-bold text-[11px]">
                              {st.state === 'worker_ready' ? 'Worker Ready' : 'Cached Ready'}
                            </span>
                            {st.state === 'cached_ready' && (
                              <button
                                onClick={() => offlineModelManager.verifyAndWarmWorker(item.modelId)}
                                className="px-2 py-1 rounded-lg bg-stone-800 hover:bg-stone-900 text-white font-bold text-[10px]"
                                title="Initialize & verify Web Worker from cache"
                              >
                                Load Worker
                              </button>
                            )}
                            <button
                              onClick={() => offlineModelManager.deleteModel(item.modelId)}
                              className="p-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50"
                              title="Delete offline model from Cache Storage"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => offlineModelManager.downloadAndLoadModel(item.modelId)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[11px] flex items-center gap-1"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{st.state === 'error' ? 'Retry Download' : 'Download Model'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                    {isDownloading && (
                      <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-600 transition-all" style={{ width: `${st.progressPercent}%` }} />
                      </div>
                    )}
                    {st.errorMessage && (
                      <p className="text-[11px] text-red-700 font-medium">{st.errorMessage}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hardware Diagnostics & Real Microphone Self-Test */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-emerald-950 flex items-center gap-1.5 text-sm">
                <Cpu className="w-4 h-4 text-emerald-700" />
                Developer &amp; Hardware Diagnostics
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={refreshDiagnostics}
                  className="p-1.5 rounded-lg border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
                  title="Refresh diagnostics"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                {onTestMicrophone && (
                  <button
                    onClick={handleTestMic}
                    disabled={micTestResult.running}
                    className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[11px] flex items-center gap-1.5 disabled:opacity-50"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>{micTestResult.running ? 'Capturing 250ms...' : 'Test Mic Capture'}</span>
                  </button>
                )}
              </div>
            </div>

            {micTestResult.ok !== undefined && (
              <div
                className={`p-2.5 rounded-lg border text-[11px] font-medium ${
                  micTestResult.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                {micTestResult.ok
                  ? `Real Capture OK: "${micTestResult.deviceLabel}" (RMS Peak: ${micTestResult.sampleLevel}/100${
                      micTestResult.sampleRate ? `, ${micTestResult.sampleRate} Hz` : ''
                    }, Tracks Released)`
                  : `Capture Failed: ${micTestResult.error}`}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              <div className="p-2 rounded-lg bg-white border border-stone-200">
                <span className="text-stone-500">Browser / OS &amp; Context: </span>
                <strong className={capReport?.isSecureContext !== false ? 'text-emerald-800' : 'text-red-700'}>
                  {capReport ? `${capReport.userAgentShort} • ${capReport.isSecureContext ? 'Secure HTTPS' : 'Insecure HTTP'}` : 'Probing...'}
                </strong>
              </div>
              <div className="p-2 rounded-lg bg-white border border-stone-200">
                <span className="text-stone-500">Mic Permission &amp; Devices: </span>
                <strong className="capitalize text-emerald-900">
                  {capReport ? `${capReport.micPermission} (${capReport.audioInputCount} inputs)` : 'checking'}
                </strong>
              </div>
              <div className="p-2 rounded-lg bg-white border border-stone-200">
                <span className="text-stone-500">Media APIs &amp; MIME: </span>
                <strong className="text-stone-800">
                  gUM:{capReport?.getUserMediaSupported ? 'Y' : 'N'} • Rec:{capReport?.mediaRecorderSupported ? 'Y' : 'N'} ({capReport?.supportedAudioMimeTypes[0] || 'none'})
                </strong>
              </div>
              <div className="p-2 rounded-lg bg-white border border-stone-200">
                <span className="text-stone-500">Voice &amp; Offline TTS ({language}): </span>
                <strong className="text-stone-800">
                  {capReport ? `${capReport.localTtsVoicesCount} OS voices (${capReport.matchingLanguageVoicesCount} matching)` : 'checking'}
                </strong>
              </div>
              <div className="p-2 rounded-lg bg-white border border-stone-200">
                <span className="text-stone-500">Online vs Offline STT: </span>
                <strong className="text-stone-800">
                  {sttStatus?.statusLabel || 'Browser Web Speech / Client Whisper'}
                </strong>
              </div>
              <div className="p-2 rounded-lg bg-white border border-stone-200">
                <span className="text-stone-500">Local Offline Whisper Status: </span>
                <strong className={capReport?.offlineWorkerInitialized ? 'text-emerald-800' : capReport?.offlineModelReady ? 'text-amber-700' : 'text-stone-700'}>
                  {capReport?.offlineWorkerInitialized
                    ? `READY (${capReport.readyOfflineModelId})`
                    : capReport?.offlineModelReady
                    ? `CACHED (${capReport.readyOfflineModelId} — Click Load Worker)`
                    : 'NOT INSTALLED (Download above or use text)'}
                </strong>
              </div>
              <div className="p-2 rounded-lg bg-white border border-stone-200 sm:col-span-2">
                <span className="text-stone-500">Service Worker &amp; Caches: </span>
                <strong className="text-stone-800">
                  {swInfo.state} • Caches: [{swInfo.caches.join(', ') || 'none'}]
                </strong>
              </div>
            </div>

            {recentDiagEvents.length > 0 && (
              <div className="p-2.5 rounded-lg bg-white border border-stone-200 text-[10px] text-stone-600 space-y-1">
                <div className="font-bold text-stone-700 uppercase">Diagnostic Event Log (Zero Secrets / Zero Raw Audio)</div>
                {recentDiagEvents.map((ev, idx) => (
                  <div key={idx} className="font-mono truncate">
                    {ev.timestamp.slice(11, 19)} [{ev.engineId}] {ev.event} {ev.audioFormat || ''} {ev.audioBytes ? `${ev.audioBytes}B` : ''} {ev.latencyMs ? `${ev.latencyMs}ms` : ''} {ev.failureReason || ''}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Truthful Independent Capability Status Matrix */}
          <div className="space-y-2">
            <h3 className="font-bold text-emerald-950 text-sm">Truthful Service Status Panel (Independent Layers)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Internet:</span>
                <span className={`font-bold ${connectivity?.internetReachable ? 'text-emerald-800' : 'text-amber-700'}`}>
                  {connectivity?.internetReachable ? 'Online' : 'Offline'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Backend API:</span>
                <span className={`font-bold ${connectivity?.apiServerReachable ? 'text-emerald-800' : 'text-amber-700'}`}>
                  {connectivity?.apiServerReachable
                    ? `Connected (/api/health OK${connectivity.lastHealthLatencyMs != null ? ` · ${connectivity.lastHealthLatencyMs}ms` : ''})`
                    : 'Unreachable'}
                </span>
                <span className="block text-[10px] text-stone-500 mt-0.5 truncate">
                  Last OK: {connectivity?.lastSuccessfulHealthCheck ? connectivity.lastSuccessfulHealthCheck.slice(11, 19) : 'None yet'}
                  {connectivity?.lastApiError ? ` • Last Error: ${connectivity.lastApiError}` : ''}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Browser Microphone:</span>
                <span className={`font-bold ${capReport?.micPermission === 'denied' ? 'text-red-700' : 'text-emerald-800'}`}>
                  {capReport?.micPermission === 'denied'
                    ? 'Permission denied'
                    : capReport?.getUserMediaSupported
                    ? `Available (${capReport?.audioInputCount ?? 0} inputs, ${capReport?.micPermission || 'prompt'})`
                    : 'Unavailable'}
                </span>
                {micTestResult.ok !== undefined && (
                  <span className="block text-[10px] text-stone-500 mt-0.5 truncate">
                    Last Mic Test: {micTestResult.ok ? `OK (${micTestResult.sampleLevel}/100)` : `Failed (${micTestResult.error})`}
                  </span>
                )}
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Browser Speech Recognition:</span>
                <span className={`font-bold ${capReport?.speechRecognitionSupported ? 'text-emerald-800' : 'text-amber-700'}`}>
                  {capReport?.speechRecognitionSupported ? 'Available' : 'Unavailable'}
                </span>
                <span className="block text-[10px] text-stone-500 mt-0.5">
                  Selected STT: {audioState?.activeSpeechEngine || 'auto'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Local Whisper &amp; Transcription:</span>
                <span className={`font-bold ${anyWhisperModelState === 'Ready' ? 'text-emerald-800' : 'text-amber-700'}`}>
                  Model: {anyWhisperModelState} • Local STT:{' '}
                  {localTranscriptionStatus.status === 'working'
                    ? `Working (${localTranscriptionStatus.latencyMs}ms)`
                    : localTranscriptionStatus.status === 'failed'
                    ? 'Failed'
                    : 'Not tested'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Browser TTS &amp; Offline TTS ({language}):</span>
                <span className="font-bold text-emerald-800">
                  Browser TTS: {(capReport?.localTtsVoicesCount ?? 0) > 0 ? `Available (${capReport?.localTtsVoicesCount})` : 'Unavailable'}
                </span>
                <span className={`block text-[10px] mt-0.5 font-semibold ${capReport?.offlineTtsSupportedForLanguage ? 'text-emerald-700' : 'text-amber-700'}`}>
                  Offline TTS: {capReport?.offlineTtsSupportedForLanguage ? 'Available (Local OS Voice Verified)' : 'Unavailable offline'} • {audioState?.ttsStatus || 'Auto'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">External AI Provider &amp; Local Knowledge:</span>
                <span className={`font-bold ${aiStatus?.configured ? 'text-emerald-800' : 'text-stone-800'}`}>
                  AI Key: {aiStatus?.configured ? 'Configured' : 'KEY NOT SET'} • Local Knowledge: Available
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-500 block">Local Database &amp; Sync Queue:</span>
                <span className="font-bold text-emerald-800 capitalize">
                  IndexedDB: Available • Sync: {(syncState?.pendingCount ?? 0) > 0 ? `Pending (${syncState?.pendingCount})` : 'Synced (0 pending)'}
                </span>
              </div>
            </div>
          </div>

          {/* Multi-User Farmer Session Isolation Control */}
          <form onSubmit={handleApplyFarmerSession} className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5">
            <h3 className="font-bold text-emerald-950 flex items-center gap-1.5 text-sm">
              <UserCheck className="w-4 h-4 text-emerald-700" />
              Farmer Session Isolation (Device Session Tag — Not Cryptographic Auth)
            </h3>
            <p className="text-stone-600">
              Separates farm records, inventory, purchases, and expenses cleanly per Farmer ID (<code>X-Farmer-Id</code>).
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={farmerIdInput}
                onChange={(e) => setFarmerIdInput(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-emerald-950 font-mono text-xs outline-none focus:border-emerald-600"
                placeholder="e.g. farmer-ravi-01"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shrink-0"
              >
                Switch ID
              </button>
            </div>
            {farmerSwitchStatus && (
              <p className="text-[11px] text-emerald-800 font-medium">{farmerSwitchStatus}</p>
            )}
          </form>

          {/* Privacy Guarantee Box */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
            <h3 className="font-bold text-emerald-950 flex items-center gap-1.5 text-sm">
              <Shield className="w-4 h-4 text-emerald-700" />
              Farmer Privacy &amp; Audio Disclosure
            </h3>
            <ul className="space-y-1.5 text-stone-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Transparent Audio Processing:</strong> Online browser speech uses the browser provider; Offline Whisper keeps 100% of audio locally inside your browser worker.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Cross-Tab Safety &amp; Release:</strong> Ending a session, hiding a tab, or errors immediately release mic tracks and locks.</span>
              </li>
            </ul>
          </div>

          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 leading-relaxed">
            <strong>Agricultural Disclaimer:</strong> Kisan Voice provides general agricultural guidance based on verified ICAR / SAU references. Always confirm pesticide sprays and severe crop outbreaks with your local Agricultural Extension Officer or KVK (1800-180-1551).
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f7faf5] border-t border-emerald-900/10 p-3 px-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg font-bold text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
