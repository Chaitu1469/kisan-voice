import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  Database,
  PhoneCall,
  ChevronRight,
  MessageSquare,
  Tractor,
  Home,
  BookOpen,
  MoreHorizontal,
  Package,
  DollarSign,
  Sprout,
  Settings,
  Globe,
  MapPin,
  RefreshCw,
  CheckCircle2,
  CloudUpload,
  AlertTriangle,
  WifiOff
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import {
  AgriculturalRecord,
  AudioState,
  ConnectivityState,
  ConversationTurn,
  FarmSummary,
  KnowledgePack,
  LanguageCode,
  SyncStateSummary
} from './types';
import { Header } from './components/Header';
import { LiveConversation } from './components/LiveConversation';
import { EvidenceModal } from './components/EvidenceModal';
import { KnowledgePackManager } from './components/KnowledgePackManager';
import { StateDistrictSelector } from './components/StateDistrictSelector';
import { LanguageModal } from './components/LanguageModal';
import { SettingsModal } from './components/SettingsModal';
import { WeatherAdvisoryCard } from './components/WeatherAdvisoryCard';
import { FarmDashboardModal } from './components/FarmDashboardModal';
import { VoiceConversationManager } from './services/voice/voiceConversationManager';
import { ConversationEngine } from './services/conversation/conversationEngine';
import { connectivityService } from './services/connectivity/connectivityService';
import { indexedDbService } from './services/storage/indexedDbService';
import { offlineDatabase } from './services/storage/offlineDatabase';
import { syncManager } from './services/sync/syncManager';
import { getLanguageInfo } from './data/languages';

type NavDestination = 'home' | 'talk' | 'farm' | 'records' | 'more';

const LANGUAGE_STORAGE_KEY = 'kisan_voice_language';
const VALID_LANGUAGE_CODES: LanguageCode[] = ['en', 'te', 'hi', 'ta', 'kn', 'mr', 'bn', 'gu', 'pa', 'or'];

function loadSavedLanguage(): LanguageCode {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) as LanguageCode | null;
      if (saved && VALID_LANGUAGE_CODES.includes(saved)) {
        return saved;
      }
    }
  } catch {}
  return 'en';
}

export const App: React.FC = () => {
  const initialLang = loadSavedLanguage();
  const [activeNav, setActiveNav] = useState<NavDestination>('home');
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(initialLang);
  const [selectedState, setSelectedState] = useState<string>('Andhra Pradesh');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Guntur');
  const [farmerName, setFarmerName] = useState<string | null>(null);

  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isPacksModalOpen, setIsPacksModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isFarmDashboardOpen, setIsFarmDashboardOpen] = useState(false);
  const [evidenceRecord, setEvidenceRecord] = useState<AgriculturalRecord | null>(null);

  const [connectivity, setConnectivity] = useState<ConnectivityState>(connectivityService.getState());
  const [syncState, setSyncState] = useState<SyncStateSummary>({
    globalStatus: 'online',
    pendingCount: 0,
    failedCount: 0,
    conflictCount: 0,
    lastSyncTimestamp: null,
    isSyncing: false,
    lastError: null
  });
  const [farmSummary, setFarmSummary] = useState<FarmSummary | null>(null);

  const [audioState, setAudioState] = useState<AudioState>({
    masterState: 'IDLE',
    isListening: false,
    isSpeaking: false,
    isProcessing: false,
    isMuted: false,
    speechDetected: false,
    stateLabel: 'idle',
    errorMessage: null,
    audioLevel: 0,
    voiceInputAvailable: true,
    voiceOutputAvailable: true
  });

  const [turns, setTurns] = useState<ConversationTurn[]>([]);
  const [liveInterimText, setLiveInterimText] = useState<string>('');
  const [liveFinalText, setLiveFinalText] = useState<string>('');
  const [downloadedPacks, setDownloadedPacks] = useState<KnowledgePack[]>([]);

  const conversationEngineRef = useRef<ConversationEngine>(
    new ConversationEngine(initialLang, 'Andhra Pradesh', 'Guntur')
  );
  const voiceManagerRef = useRef<VoiceConversationManager | null>(null);
  const processTurnRef = useRef<(text: string) => Promise<void>>(async () => {});

  processTurnRef.current = async (farmerText: string) => {
    const vm = voiceManagerRef.current;
    if (!vm) return;

    vm.transitionState('EXECUTING', 'executing_farm_and_ai_turn');
    const isOfflineMode = !connectivityService.getState().isOnline;
    const response = await conversationEngineRef.current.processFarmerTurnAsync(
      farmerText,
      isOfflineMode
    );

    setTurns(conversationEngineRef.current.getHistory());
    setFarmerName(conversationEngineRef.current.getFarmerName());

    if (response.retrievedEvidence) {
      setEvidenceRecord(response.retrievedEvidence);
    }

    indexedDbService.getFarmSummary().then(setFarmSummary).catch(() => {});

    if (response.voiceAction === 'slower') {
      vm.adjustSpeechRate(-0.18);
    } else if (response.voiceAction === 'faster') {
      vm.adjustSpeechRate(0.18);
    }

    const nextListening = response.expectsConfirmation
      ? 'WAITING_FOR_CONFIRMATION'
      : response.expectsClarification
      ? 'WAITING_FOR_CLARIFICATION'
      : 'LISTENING';

    if (response.voiceAction === 'stop_speaking') {
      vm.stopSpeaking();
    } else {
      vm.speakResponse(response.responseText, nextListening);
    }
  };

  useEffect(() => {
    voiceManagerRef.current = new VoiceConversationManager(
      {
        onAudioStateChange: (state) => setAudioState(state),
        onTranscriptUpdate: (interim, finalSoFar) => {
          setLiveInterimText(interim);
          setLiveFinalText(finalSoFar);
        },
        onTurnFinalized: async (text) => {
          await processTurnRef.current(text);
        }
      },
      initialLang
    );

    const unsubConn = connectivityService.subscribe((state) => {
      setConnectivity(state);
      voiceManagerRef.current?.updateCapabilitiesStatus();
    });

    const unsubSync = syncManager.subscribe((s) => setSyncState(s));
    const unsubDb = indexedDbService.subscribe(() => {
      indexedDbService.getFarmSummary().then(setFarmSummary).catch(() => {});
    });

    offlineDatabase.settings
      .get('preferredLanguage')
      .then((entry: { key: string; value?: LanguageCode } | undefined) => {
        if (entry?.value && VALID_LANGUAGE_CODES.includes(entry.value) && entry.value !== initialLang) {
          setCurrentLanguage(entry.value);
          conversationEngineRef.current.setLanguage(entry.value);
          voiceManagerRef.current?.setLanguage(entry.value);
        }
      })
      .catch(() => {});

    indexedDbService.getDownloadedPacks().then(setDownloadedPacks);
    indexedDbService.getFarmSummary().then(setFarmSummary);
    indexedDbService.getRecentTurns().then((savedTurns) => {
      if (savedTurns && savedTurns.length > 0) {
        const sorted = [...savedTurns].sort((a, b) => a.timestamp - b.timestamp);
        sorted.forEach((t) => conversationEngineRef.current.addTurn(t));
        setTurns(sorted);
      }
    });

    return () => {
      unsubConn();
      unsubSync();
      unsubDb();
      voiceManagerRef.current?.destroy();
    };
  }, []);

  const handleSelectLanguage = (code: LanguageCode) => {
    setCurrentLanguage(code);
    conversationEngineRef.current.setLanguage(code);
    voiceManagerRef.current?.setLanguage(code);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
      }
    } catch {}
    offlineDatabase.settings.put({ key: 'preferredLanguage', value: code }).catch(() => {});
  };

  const handleSelectLocation = (stateName: string, districtName: string) => {
    setSelectedState(stateName);
    setSelectedDistrict(districtName);
    conversationEngineRef.current.setLocation(stateName, districtName);
  };

  const handleStartConversation = async () => {
    const vm = voiceManagerRef.current;
    if (!vm) return;

    vm.unlockAudioSync();
    setActiveNav('talk');
    await vm.startSession(currentLanguage);

    if (conversationEngineRef.current.getHistory().length === 0) {
      let greeting = '';
      if (currentLanguage === 'te') {
        greeting = 'నమస్కారం! కిసాన్ వాయిస్‌కు స్వాగతం. ఈరోజు మీకు ఎలా సహాయపడగలను?';
      } else if (currentLanguage === 'hi') {
        greeting = 'नमस्ते! किसान वॉइस में आपका स्वागत है। आज मैं आपकी क्या मदद कर सकता हूँ?';
      } else {
        greeting = 'Namaste! Welcome to Kisan Voice. How is your farming going today?';
      }

      const greetingTurn: ConversationTurn = {
        id: 'turn-assistant-' + Date.now(),
        speaker: 'assistant',
        text: greeting,
        language: currentLanguage,
        timestamp: Date.now()
      };

      conversationEngineRef.current.addTurn(greetingTurn);
      setTurns(conversationEngineRef.current.getHistory());
      indexedDbService.saveTurn(greetingTurn);
      vm.speakResponse(greeting, 'LISTENING');
    }
  };

  const handleClearChat = async () => {
    voiceManagerRef.current?.speechSynthesis.cancel();
    conversationEngineRef.current.resetContext();
    setFarmerName(null);
    await indexedDbService.clearHistory();
    setTurns([]);
    setLiveInterimText('');
    setLiveFinalText('');
    setEvidenceRecord(null);
    if (voiceManagerRef.current?.isActive()) {
      voiceManagerRef.current.transitionState('LISTENING', 'clear_chat');
    }
  };

  const handleEndConversation = () => {
    voiceManagerRef.current?.endSession();
    setLiveInterimText('');
    setLiveFinalText('');
    setActiveNav('home');
  };

  const askByVoice = async (queryText: string) => {
    await handleStartConversation();
    setTimeout(() => {
      voiceManagerRef.current?.handleFarmerInput(queryText, true);
    }, 350);
  };

  const langInfo = getLanguageInfo(currentLanguage);
  const navItems: { id: NavDestination; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" aria-hidden="true" /> },
    { id: 'talk', label: 'Talk', icon: <Mic className="w-5 h-5" aria-hidden="true" /> },
    { id: 'farm', label: 'My Farm', icon: <Tractor className="w-5 h-5" aria-hidden="true" /> },
    { id: 'records', label: 'Records', icon: <Package className="w-5 h-5" aria-hidden="true" /> },
    { id: 'more', label: 'More', icon: <MoreHorizontal className="w-5 h-5" aria-hidden="true" /> }
  ];

  const fertRemaining =
    farmSummary?.inventoryStock
      .filter((i) => i.category === 'fertilizer')
      .reduce((acc, i) => acc + i.recordedStock, 0) ?? 0;

  return (
    <div className={`${activeNav === 'talk' ? 'h-dvh overflow-hidden' : 'min-h-screen'} kv-bg-pattern text-[#25332D] flex flex-col`}>
      <Header
        connectivity={connectivity}
        syncState={syncState}
        currentLanguage={currentLanguage}
        selectedState={selectedState}
        selectedDistrict={selectedDistrict}
        farmerName={farmerName}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onToggleSimulatedOffline={() => connectivityService.toggleSimulatedOffline()}
        onTriggerSync={() => syncManager.syncNow(true)}
        onGoHome={() => setActiveNav('home')}
      />

      {/* Unified Desktop Sidebar + Responsive Main Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex min-h-0">
        {/* Desktop Navigation Sidebar */}
        <aside
          className="hidden md:flex flex-col w-56 lg:w-60 shrink-0 p-4 border-r border-[#123C2D]/10 bg-[#FAF9F4]/80 justify-between"
          aria-label="Primary Navigation"
        >
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-bold transition ${
                    active
                      ? 'bg-[#123C2D] text-white shadow-xs'
                      : 'text-[#25332D] hover:bg-[#E8F1E8] hover:text-[#123C2D]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span className={active ? 'text-[#E6B85C]' : 'text-[#176B45]'}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Compact Desktop Assistant Readiness Card */}
          <div className="p-3.5 rounded-2xl bg-[#E8F1E8] border border-[#176B45]/20 space-y-2 text-xs">
            <div className="font-bold text-[#123C2D] flex items-center justify-between">
              <span>Voice Status</span>
              <span className="h-2 w-2 rounded-full bg-[#38A169]" aria-hidden="true" />
            </div>
            <p className="text-[#25332D]/85 leading-relaxed">
              {audioState.activeSpeechEngine === 'offline_whisper'
                ? 'Offline Whisper Ready'
                : connectivity.isOnline
                ? 'Browser Speech Ready'
                : 'Offline Text Mode'}
            </p>
            <button
              type="button"
              onClick={() => setIsSettingsModalOpen(true)}
              className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg bg-white border border-[#123C2D]/15 text-[#123C2D] font-bold text-[11px] hover:bg-[#FAF9F4]"
            >
              Voice Readiness →
            </button>
          </div>
        </aside>

        {/* Main Workspace Container (Bottom padding clears fixed mobile nav bar cleanly) */}
        <main className={`flex-1 min-w-0 min-h-0 flex flex-col ${activeNav === 'talk' ? 'overflow-hidden p-2.5 sm:p-4 pb-16 md:pb-4' : 'p-3.5 sm:p-6 pb-24 md:pb-6'}`}>
          {/* VIEW 1: HOME DASHBOARD */}
          {activeNav === 'home' && (
            <div className="space-y-6 max-w-5xl w-full mx-auto">
              {/* Hero Voice-First Card */}
              <section
                className="rounded-3xl bg-[#123C2D] text-white p-5 sm:p-8 border border-[#E6B85C]/25 shadow-sm"
                aria-labelledby="welcome-heading"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-3 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FAF9F4] text-xs font-semibold">
                      <span className="h-2 w-2 rounded-full bg-[#E6B85C]" aria-hidden="true" />
                      <span>{connectivity.statusLabel} • {langInfo.nativeName}</span>
                    </div>

                    <h1 id="welcome-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
                      {currentLanguage === 'te'
                        ? `నమస్కారం${farmerName ? ` ${farmerName} గారూ` : ''}! కిసాన్ వాయిస్‌కు స్వాగతం`
                        : currentLanguage === 'hi'
                        ? `नमस्ते${farmerName ? ` ${farmerName} जी` : ''}! किसान वॉइस में आपका स्वागत है`
                        : `Namaste${farmerName ? `, ${farmerName}` : ''}! Welcome to Kisan Voice`}
                    </h1>

                    <p className="text-sm sm:text-base text-[#E8F1E8]/90 leading-relaxed">
                      {currentLanguage === 'te'
                        ? 'మీ భాషలో సహజంగా మాట్లాడి పంట సలహాలు మరియు పొలం వివరాలు తెలుసుకోండి.'
                        : currentLanguage === 'hi'
                        ? 'अपनी भाषा में बोलकर फसल सलाह, खाद-पानी और खेत का हिसाब पूछें।'
                        : 'Talk to your farming assistant in your language.'}
                    </p>
                  </div>

                  {/* Prominent Primary Microphone Action */}
                  <div className="shrink-0 flex flex-col items-center">
                    <button
                      type="button"
                      onClick={handleStartConversation}
                      className="h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-[#E6B85C] hover:brightness-95 active:scale-95 text-[#123C2D] font-extrabold shadow-md transition flex flex-col items-center justify-center p-2 border-4 border-[#FAF9F4]/25"
                    >
                      <Mic className="w-8 h-8 sm:w-9 sm:h-9 mb-1 text-[#123C2D]" aria-hidden="true" />
                      <span className="text-xs sm:text-sm font-black uppercase tracking-wider leading-tight text-center">
                        {currentLanguage === 'te' ? 'మాట్లాడండి' : currentLanguage === 'hi' ? 'बात करें' : 'Start Voice'}
                      </span>
                    </button>
                    <span className="text-xs text-[#E8F1E8]/85 font-medium mt-2.5 text-center">
                      Tap to start speaking • Text ready too
                    </span>
                  </div>
                </div>
              </section>

              {/* Supporting 6-Tile Feature Hub */}
              <section aria-label="Quick Farm Actions">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#6B776F] mb-3">
                  What would you like to do?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  <button
                    type="button"
                    onClick={() => askByVoice('I have a problem with my cotton crop.')}
                    className="min-h-[88px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/50 border border-[#123C2D]/12 text-left transition flex items-start gap-3.5"
                  >
                    <span className="p-2.5 rounded-xl bg-[#E8F1E8] text-[#176B45] shrink-0">
                      <Sprout className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#123C2D]">Ask about your crops</h3>
                      <p className="text-xs text-[#6B776F] mt-0.5 leading-relaxed">
                        Leaf yellowing, pests, irrigation &amp; crop stage guidance
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('farm')}
                    className="min-h-[88px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/50 border border-[#123C2D]/12 text-left transition flex items-start gap-3.5"
                  >
                    <span className="p-2.5 rounded-xl bg-[#E8F1E8] text-[#176B45] shrink-0">
                      <Tractor className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#123C2D]">Manage your farm</h3>
                      <p className="text-xs text-[#6B776F] mt-0.5 leading-relaxed">
                        {farmSummary?.totalLandAcres ?? 0} acres • {farmSummary?.cropsPlanted.length || 0} active crop(s)
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('records')}
                    className="min-h-[88px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/50 border border-[#123C2D]/12 text-left transition flex items-start gap-3.5"
                  >
                    <span className="p-2.5 rounded-xl bg-[#E8F1E8] text-[#176B45] shrink-0">
                      <Package className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#123C2D]">Check inventory</h3>
                      <p className="text-xs text-[#6B776F] mt-0.5 leading-relaxed">
                        {fertRemaining} kg fertilizer in recorded stock
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('records')}
                    className="min-h-[88px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/50 border border-[#123C2D]/12 text-left transition flex items-start gap-3.5"
                  >
                    <span className="p-2.5 rounded-xl bg-[#E8F1E8] text-[#176B45] shrink-0">
                      <DollarSign className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#123C2D]">Track purchases &amp; expenses</h3>
                      <p className="text-xs text-[#6B776F] mt-0.5 leading-relaxed">
                        ₹{farmSummary?.totalExpenditure ?? 0} spent • Rev ₹{farmSummary?.totalRevenue ?? 0}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPacksModalOpen(true)}
                    className="min-h-[88px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/50 border border-[#123C2D]/12 text-left transition flex items-start gap-3.5"
                  >
                    <span className="p-2.5 rounded-xl bg-[#E8F1E8] text-[#176B45] shrink-0">
                      <BookOpen className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#123C2D]">Agricultural knowledge</h3>
                      <p className="text-xs text-[#6B776F] mt-0.5 leading-relaxed">
                        {downloadedPacks.length} offline ICAR/SAU knowledge pack(s) saved
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('talk')}
                    className="min-h-[88px] p-4 rounded-2xl bg-[#E8F1E8]/70 hover:bg-[#E8F1E8] border border-[#176B45]/20 text-left transition flex items-start gap-3.5"
                  >
                    <span className="p-2.5 rounded-xl bg-white text-[#123C2D] shrink-0 border border-[#123C2D]/10">
                      <MessageSquare className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#123C2D]">Recent conversations</h3>
                      <p className="text-xs text-[#6B776F] mt-0.5 leading-relaxed truncate">
                        {turns.length > 0
                          ? `${turns.length} message(s) — Continue chat`
                          : 'No conversations yet — Tap to begin'}
                      </p>
                    </div>
                  </button>
                </div>
              </section>

              {/* Weather Summary */}
              <WeatherAdvisoryCard
                state={selectedState}
                district={selectedDistrict}
                language={currentLanguage}
                isOnline={connectivity.isOnline}
              />

              {/* Natural Spoken Prompts */}
              <section aria-label="Sample Questions">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#6B776F] mb-3">
                  Try saying in {langInfo.nativeName}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {langInfo.sampleQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => askByVoice(q.text)}
                      className="min-h-[88px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/60 border border-[#123C2D]/12 text-left transition flex flex-col justify-between gap-2"
                    >
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded-md bg-[#E8F1E8] text-[#176B45] text-[11px] font-bold mb-1.5">
                          {q.crop}
                        </span>
                        <p className="text-sm font-semibold text-[#123C2D] leading-snug">"{q.text}"</p>
                      </div>
                      <span className="text-xs font-bold text-[#176B45] flex items-center gap-1">
                        Ask Assistant <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* National Kisan Call Centre Footer */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#123C2D]/12 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5 text-[#25332D]">
                  <PhoneCall className="w-4 h-4 text-[#176B45] shrink-0" aria-hidden="true" />
                  <span>Need local agronomist confirmation? National Kisan Call Centre: <strong>1800-180-1551</strong></span>
                </div>
                <a
                  href="tel:18001801551"
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#E8F1E8] text-[#123C2D] font-bold text-xs inline-flex items-center hover:bg-[#dceadd]"
                >
                  Call Toll-Free
                </a>
              </div>
            </div>
          )}

          {/* VIEW 2: VOICE ASSISTANT CONVERSATION WORKSPACE */}
          {activeNav === 'talk' && (
            <div className="flex-1 min-h-0 flex flex-col w-full max-w-6xl mx-auto">
              <LiveConversation
                audioState={audioState}
                currentLanguage={currentLanguage}
                farmerName={farmerName}
                turns={turns}
                liveInterimText={liveInterimText}
                liveFinalText={liveFinalText}
                isOffline={!connectivity.isOnline}
                farmSummary={farmSummary}
                syncState={syncState}
                onToggleMute={() => voiceManagerRef.current?.toggleMute()}
                onTogglePauseSpeaking={() => voiceManagerRef.current?.togglePauseSpeaking()}
                onStopSpeaking={() => voiceManagerRef.current?.stopSpeaking()}
                onRetryMicrophone={() => voiceManagerRef.current?.recoverFromError()}
                onReplayLastResponse={async () => {
                  const last = [...turns].reverse().find((t) => t.speaker === 'assistant');
                  if (last) voiceManagerRef.current?.speakResponse(last.text, 'LISTENING');
                }}
                onReplaySpecificTurn={(text) => voiceManagerRef.current?.speakResponse(text, 'LISTENING')}
                onClearChat={handleClearChat}
                onEndConversation={handleEndConversation}
                onStartVoiceSession={handleStartConversation}
                onViewEvidence={(record) => setEvidenceRecord(record)}
                onDirectAnswer={(text) => {
                  voiceManagerRef.current?.unlockAudioSync();
                  voiceManagerRef.current?.handleFarmerInput(text, true);
                }}
                onChangeLanguage={() => setIsLanguageModalOpen(true)}
                onTriggerSync={() => syncManager.syncNow(true)}
              />
            </div>
          )}

          {/* VIEW 3: MY FARM */}
          {activeNav === 'farm' && (
            <div className="space-y-5 max-w-5xl w-full mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#123C2D]">My Farm Overview</h1>
                  <p className="text-xs sm:text-sm text-[#6B776F]">
                    Verified local IndexedDB farm profile, land size, active crops &amp; stage plans
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFarmDashboardOpen(true)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#123C2D]/15 text-[#123C2D] text-xs font-bold hover:bg-[#E8F1E8]"
                  >
                    Full Ledger Modal
                  </button>
                  <button
                    type="button"
                    onClick={handleStartConversation}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#123C2D] text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Mic className="w-4 h-4 text-[#E6B85C]" aria-hidden="true" />
                    <span>Update via Voice</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-2xl bg-white border border-[#123C2D]/12">
                  <span className="text-xs font-bold text-[#6B776F] uppercase">Farmer &amp; Region</span>
                  <div className="text-lg font-extrabold text-[#123C2D] mt-1">
                    {farmerName || 'Guest Session'}
                  </div>
                  <p className="text-xs text-[#6B776F] mt-0.5">{selectedDistrict}, {selectedState}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#E8F1E8] border border-[#176B45]/20">
                  <span className="text-xs font-bold text-[#176B45] uppercase">Total Registered Land</span>
                  <div className="text-lg font-extrabold text-[#123C2D] mt-1">
                    {farmSummary?.totalLandAcres ?? 0} Acres
                  </div>
                  <p className="text-xs text-[#25332D]/80 mt-0.5">
                    {farmSummary?.activeFieldsCount ?? 0} field(s) • {farmSummary?.activeFarmsCount ?? 0} farm(s)
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-[#123C2D]/12">
                  <span className="text-xs font-bold text-[#6B776F] uppercase">Active Crops</span>
                  <div className="text-lg font-extrabold text-[#123C2D] mt-1 truncate">
                    {farmSummary && farmSummary.cropsPlanted.length > 0 ? farmSummary.cropsPlanted.join(', ') : 'None registered'}
                  </div>
                  <p className="text-xs text-[#6B776F] mt-0.5">Speak e.g. "I have 2 acres of chilli"</p>
                </div>
              </div>

              {farmSummary && farmSummary.evaluations.length > 0 ? (
                farmSummary.evaluations.map((ev, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-white border border-[#123C2D]/12 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-base font-bold text-[#123C2D]">{ev.crop} — {ev.currentCropStage}</h2>
                      <span className="px-2.5 py-1 rounded-full bg-[#E8F1E8] text-[#176B45] text-xs font-bold">
                        Spent ₹{ev.actualSpent} / Est. ₹{ev.budgetEstimated}
                      </span>
                    </div>
                    <p className="text-sm text-[#25332D] leading-relaxed">
                      {currentLanguage === 'te' ? ev.summaryMessage.te : currentLanguage === 'hi' ? ev.summaryMessage.hi : ev.summaryMessage.en}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-6 rounded-2xl bg-white border border-[#123C2D]/12 text-center space-y-2">
                  <p className="text-sm text-[#6B776F]">
                    No crop plan registered yet. Say <strong>"I have two acres in Guntur and I want to grow chilli"</strong> to build a stage plan.
                  </p>
                </div>
              )}

              <WeatherAdvisoryCard
                state={selectedState}
                district={selectedDistrict}
                language={currentLanguage}
                isOnline={connectivity.isOnline}
              />
            </div>
          )}

          {/* VIEW 4: FARM RECORDS (INVENTORY, PURCHASES, EXPENSES & SYNC) */}
          {activeNav === 'records' && (
            <div className="space-y-5 max-w-5xl w-full mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#123C2D]">Farm Records &amp; Finances</h1>
                  <p className="text-xs sm:text-sm text-[#6B776F]">
                    Real recorded inputs, expenses, sales &amp; offline synchronization queue
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => syncManager.syncNow(true)}
                  disabled={syncState.isSyncing}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#176B45] hover:bg-[#123C2D] text-white text-xs font-bold flex items-center gap-2 disabled:opacity-50"
                >
                  {syncState.isSyncing ? (
                    <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : syncState.globalStatus === 'synchronized' ? (
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <CloudUpload className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Sync Now ({syncState.pendingCount} pending)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-2xl bg-white border border-[#123C2D]/12">
                  <span className="text-xs font-bold text-[#6B776F] uppercase">Total Expenditure</span>
                  <div className="text-2xl font-extrabold text-[#25332D] mt-1">₹{farmSummary?.totalExpenditure ?? 0}</div>
                  <p className="text-xs text-[#6B776F]">Verified purchases &amp; farm work</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-[#123C2D]/12">
                  <span className="text-xs font-bold text-[#6B776F] uppercase">Sales Revenue</span>
                  <div className="text-2xl font-extrabold text-[#176B45] mt-1">₹{farmSummary?.totalRevenue ?? 0}</div>
                  <p className="text-xs text-[#6B776F]">
                    Net: {(farmSummary?.profitLoss ?? 0) >= 0 ? '+' : '-'}₹{Math.abs(farmSummary?.profitLoss ?? 0)}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#E8F1E8] border border-[#176B45]/20">
                  <span className="text-xs font-bold text-[#176B45] uppercase">Sync Queue Status</span>
                  <div className="text-lg font-extrabold text-[#123C2D] mt-1 capitalize">
                    {syncState.globalStatus.replace(/_/g, ' ')}
                  </div>
                  <p className="text-xs text-[#25332D]/80">Pending: {syncState.pendingCount} • Conflicts: {syncState.conflictCount}</p>
                </div>
              </div>

              {/* Inventory Ledger Table */}
              <div className="rounded-2xl bg-white border border-[#123C2D]/12 overflow-hidden">
                <div className="px-4 py-3 bg-[#E8F1E8]/60 border-b border-[#123C2D]/10 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#123C2D]">Inventory Stock Ledger</h2>
                  <span className="text-[11px] text-[#6B776F]">Calculated from immutable transactions</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <thead className="bg-[#FAF9F4] text-[#6B776F] text-[11px] uppercase border-b border-[#123C2D]/10">
                      <tr>
                        <th className="p-3">Item</th>
                        <th className="p-3">Category</th>
                        <th className="p-3 text-right">In</th>
                        <th className="p-3 text-right">Used / Loss</th>
                        <th className="p-3 text-right">Closing</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#123C2D]/10">
                      {farmSummary && farmSummary.inventoryStock.length > 0 ? (
                        farmSummary.inventoryStock.map((item, idx) => (
                          <tr key={item.id || idx}>
                            <td className="p-3 font-bold text-[#123C2D]">{item.itemName}</td>
                            <td className="p-3 capitalize text-[#6B776F]">{item.category}</td>
                            <td className="p-3 text-right">
                              {+(item.openingStock + item.purchasedQuantity + item.returnedQuantity + item.transfersInQuantity).toFixed(2)} {item.unit}
                            </td>
                            <td className="p-3 text-right">
                              {+(item.usedQuantity + item.lossesQuantity + item.transfersOutQuantity).toFixed(2)} {item.unit}
                            </td>
                            <td className="p-3 text-right font-extrabold text-[#176B45]">
                              {item.recordedStock} {item.unit}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-6 text-center text-xs text-[#6B776F]">
                            No inventory records yet. Say "I bought 20 kg of urea for 500 rupees" to log an entry.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Farm Diary List */}
              <div className="rounded-2xl bg-white border border-[#123C2D]/12 p-4 space-y-2.5">
                <h2 className="text-sm font-bold text-[#123C2D]">Recent Farm Diary Entries</h2>
                {farmSummary && farmSummary.recentActivities.length > 0 ? (
                  farmSummary.recentActivities.map((act) => (
                    <div key={act.id} className="p-3 rounded-xl bg-[#FAF9F4] border border-[#123C2D]/10 flex items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-[#123C2D] capitalize">{act.activityType.replace(/_/g, ' ')}</span>
                        <span className="text-[#6B776F]"> — {act.crop} ({act.date})</span>
                        {act.notes && <p className="text-[#6B776F] mt-0.5">{act.notes}</p>}
                      </div>
                      {act.cost ? <span className="font-bold text-[#C74747]">₹{act.cost}</span> : null}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-[#6B776F] py-2">No farm diary entries recorded yet.</p>
                )}
              </div>
            </div>
          )}

          {/* VIEW 5: MORE (SETTINGS, DIAGNOSTICS, KNOWLEDGE PACKS & REGION) */}
          {activeNav === 'more' && (
            <div className="space-y-4 max-w-3xl w-full mx-auto">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#123C2D]">Tools, Knowledge &amp; Settings</h1>
                <p className="text-xs sm:text-sm text-[#6B776F]">
                  Offline AI models, language preferences, diagnostics &amp; regional farm settings
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIsSettingsModalOpen(true)}
                  className="min-h-[84px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/60 border border-[#123C2D]/12 text-left flex items-center gap-3.5 transition"
                >
                  <span className="p-2.5 rounded-xl bg-[#123C2D] text-[#E6B85C] shrink-0">
                    <Settings className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-[#123C2D]">Voice Readiness &amp; Settings</h2>
                    <p className="text-xs text-[#6B776F]">Download Offline Whisper, mic test &amp; service health</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setIsPacksModalOpen(true)}
                  className="min-h-[84px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/60 border border-[#123C2D]/12 text-left flex items-center gap-3.5 transition"
                >
                  <span className="p-2.5 rounded-xl bg-[#E8F1E8] text-[#176B45] shrink-0">
                    <Database className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-[#123C2D]">Offline Knowledge Packs</h2>
                    <p className="text-xs text-[#6B776F]">{downloadedPacks.length} ICAR/SAU pack(s) saved locally</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setIsLanguageModalOpen(true)}
                  className="min-h-[84px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/60 border border-[#123C2D]/12 text-left flex items-center gap-3.5 transition"
                >
                  <span className="p-2.5 rounded-xl bg-[#E8F1E8] text-[#176B45] shrink-0">
                    <Globe className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-[#123C2D]">Language ({langInfo.nativeName})</h2>
                    <p className="text-xs text-[#6B776F]">English, Telugu, Hindi &amp; regional registry</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setIsLocationModalOpen(true)}
                  className="min-h-[84px] p-4 rounded-2xl bg-white hover:bg-[#E8F1E8]/60 border border-[#123C2D]/12 text-left flex items-center gap-3.5 transition"
                >
                  <span className="p-2.5 rounded-xl bg-[#E8F1E8] text-[#176B45] shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-[#123C2D]">Region ({selectedDistrict})</h2>
                    <p className="text-xs text-[#6B776F]">{selectedState} • Weather &amp; regional advice</p>
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={() => connectivityService.toggleSimulatedOffline()}
                className="w-full min-h-[48px] p-4 rounded-2xl bg-amber-50 border border-amber-200 text-left flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <WifiOff className="w-5 h-5 text-amber-800 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-sm font-bold text-amber-950 block">Offline Mode Simulation</span>
                    <span className="text-xs text-amber-900">Current state: {connectivity.statusLabel} (Tap to toggle)</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white text-amber-950 font-bold text-xs border border-amber-300">
                  Toggle
                </span>
              </button>

              <div className="p-4 rounded-2xl bg-[#E8F1E8] border border-[#176B45]/20 flex items-start gap-3 text-xs text-[#25332D]">
                <AlertTriangle className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Verified ICAR / SAU guidance only. Always verify pesticide sprays and severe outbreaks with your local Agricultural Officer or Kisan Call Centre (<strong>1800-180-1551</strong>).
                </span>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (48px+ targets, safe-area inset) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#123C2D]/15 px-1 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] flex items-center justify-around shadow-lg"
        aria-label="Mobile Navigation"
      >
        {navItems.map((item) => {
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveNav(item.id)}
              className={`min-h-[48px] flex-1 flex flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-bold transition ${
                active ? 'text-[#123C2D] bg-[#E8F1E8]' : 'text-[#6B776F]'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <span className={active ? 'text-[#176B45]' : 'text-[#6B776F]'}>{item.icon}</span>
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Modals */}
      {isLanguageModalOpen && (
        <LanguageModal
          currentLanguage={currentLanguage}
          onSelectLanguage={handleSelectLanguage}
          onClose={() => setIsLanguageModalOpen(false)}
        />
      )}

      {isLocationModalOpen && (
        <StateDistrictSelector
          currentLanguage={currentLanguage}
          selectedState={selectedState}
          selectedDistrict={selectedDistrict}
          onSelect={handleSelectLocation}
          onClose={() => setIsLocationModalOpen(false)}
        />
      )}

      {isPacksModalOpen && (
        <KnowledgePackManager
          language={currentLanguage}
          onClose={() => {
            setIsPacksModalOpen(false);
            indexedDbService.getDownloadedPacks().then(setDownloadedPacks);
          }}
        />
      )}

      {isSettingsModalOpen && (
        <SettingsModal
          language={currentLanguage}
          connectivity={connectivity}
          syncState={syncState}
          audioState={audioState}
          onTestSpeakers={() => voiceManagerRef.current?.speechSynthesis.testSpeakers()}
          onTestMicrophone={() =>
            voiceManagerRef.current?.runMicrophoneSelfTest() ??
            Promise.resolve({ ok: false, deviceLabel: 'Unavailable', sampleLevel: 0, error: 'Voice manager not initialized' })
          }
          onProbeCapabilities={() => voiceManagerRef.current?.probeCapabilities() ?? Promise.resolve(null)}
          onSelectSpeechEngine={(eng) => voiceManagerRef.current?.setPreferredSpeechEngine(eng)}
          onClose={() => setIsSettingsModalOpen(false)}
        />
      )}

      {evidenceRecord && (
        <EvidenceModal
          record={evidenceRecord}
          language={currentLanguage}
          onClose={() => setEvidenceRecord(null)}
        />
      )}

      {isFarmDashboardOpen && (
        <FarmDashboardModal
          language={currentLanguage}
          onVoiceQuery={(text) => {
            setIsFarmDashboardOpen(false);
            askByVoice(text);
          }}
          onClose={() => setIsFarmDashboardOpen(false)}
        />
      )}
      <Analytics />
    </div>
  );
};

export default App;
