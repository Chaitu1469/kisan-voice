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
  Sprout,
  Settings,
  Globe,
  MapPin,
  RefreshCw,
  CheckCircle2,
  CloudUpload,
  AlertTriangle,
  WifiOff,
  ArrowUpRight,
  ShieldCheck,
  IndianRupee,
  Droplets,
  Leaf,
  HardDrive,
  Volume2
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
  OfflineModelId,
  OfflineModelStatus,
  SyncStateSummary
} from './types';
import { Header, NavDestination } from './components/Header';
import { LiveConversation } from './components/LiveConversation';
import { EvidenceModal } from './components/EvidenceModal';
import { KnowledgePackManager } from './components/KnowledgePackManager';
import { StateDistrictSelector } from './components/StateDistrictSelector';
import { LanguageModal } from './components/LanguageModal';
import { SettingsModal } from './components/SettingsModal';
import { WeatherAdvisoryCard } from './components/WeatherAdvisoryCard';
import { FarmDashboardModal } from './components/FarmDashboardModal';
import { SmartAgriImage } from './components/SmartAgriImage';
import { VoiceConversationManager } from './services/voice/voiceConversationManager';
import { ConversationEngine } from './services/conversation/conversationEngine';
import { connectivityService } from './services/connectivity/connectivityService';
import { indexedDbService } from './services/storage/indexedDbService';
import { offlineDatabase } from './services/storage/offlineDatabase';
import { syncManager } from './services/sync/syncManager';
import { offlineModelManager } from './services/speech/offlineModelManager';
import { getLanguageInfo } from './data/languages';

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

function getCropThumbnail(cropName: string): string {
  const normalized = cropName.toLowerCase();
  if (normalized.includes('cotton')) return '/images/crop-cotton.webp';
  if (normalized.includes('paddy') || normalized.includes('rice')) return '/images/crop-paddy.webp';
  if (normalized.includes('chilli') || normalized.includes('pepper')) return '/images/crop-chilli.webp';
  return '/images/farm-irrigation.webp';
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
  const [offlineModels, setOfflineModels] = useState<Record<OfflineModelId, OfflineModelStatus>>({
    'Xenova/whisper-tiny': offlineModelManager.getStatus('Xenova/whisper-tiny'),
    'Xenova/whisper-base': offlineModelManager.getStatus('Xenova/whisper-base')
  });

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
    const unsubModels = offlineModelManager.subscribe((updated) => {
      setOfflineModels((prev) => ({ ...prev, [updated.modelId]: updated }));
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
      unsubModels();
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

  const totalInventoryItems = farmSummary?.inventoryStock.length ?? 0;
  const whisperReadyCount = Object.values(offlineModels).filter(
    (m) => m.state === 'worker_ready' || m.state === 'cached_ready'
  ).length;
  const recentTurn = turns.length > 0 ? turns[turns.length - 1] : null;

  return (
    <div className={`${activeNav === 'talk' ? 'h-dvh overflow-hidden' : 'min-h-screen'} kv-bg-pattern text-[#202D27] flex flex-col`}>
      <Header
        connectivity={connectivity}
        syncState={syncState}
        currentLanguage={currentLanguage}
        selectedState={selectedState}
        selectedDistrict={selectedDistrict}
        farmerName={farmerName}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onToggleSimulatedOffline={() => connectivityService.toggleSimulatedOffline()}
        onTriggerSync={() => syncManager.syncNow(true)}
        onGoHome={() => setActiveNav('home')}
      />

      <main
        className={`flex-1 min-w-0 min-h-0 flex flex-col max-w-7xl w-full mx-auto ${
          activeNav === 'talk'
            ? 'overflow-hidden p-2.5 sm:p-4 pb-[72px] md:pb-4'
            : 'p-3.5 sm:p-6 lg:px-8 pb-24 md:pb-8'
        }`}
      >
        {/* VIEW 1: PREMIUM EDITORIAL BENTO DASHBOARD */}
        {activeNav === 'home' && (
          <div className="space-y-6 w-full">
            {/* IMMERSIVE AGRICULTURAL HERO WITH LOCAL FIELD PHOTOGRAPHY */}
            <section
              className="relative rounded-3xl overflow-hidden bg-[#102F24] text-white border border-[#D9AD55]/25 shadow-md"
              aria-labelledby="welcome-heading"
            >
              <SmartAgriImage
                src="/images/hero-farm.webp"
                alt="Indian farmer inspecting healthy green fields in warm early-morning sunlight"
                priority
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              {/* Directional Dark Forest Gradient Scrim for WCAG Contrast */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#102F24]/95 via-[#102F24]/80 to-[#143F30]/40"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#102F24]/70 via-transparent to-transparent md:hidden"
                aria-hidden="true"
              />

              <div className="relative z-10 p-5 sm:p-7 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left Editorial Welcome + Dual CTAs */}
                <div className="lg:col-span-8 space-y-3.5 max-w-2xl">
                  <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-white/12 backdrop-blur-xs border border-white/20 text-[#F8F6EF] text-xs font-semibold">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        connectivity.isOnline ? 'bg-[#53A66B]' : 'bg-[#D9AD55]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{langInfo.nativeName}</span>
                    <span aria-hidden="true">•</span>
                    <span>{connectivity.statusLabel}</span>
                    <span className="hidden sm:inline text-[#E5EFE5]/80">• {selectedDistrict}</span>
                  </div>

                  <h1
                    id="welcome-heading"
                    className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight leading-[1.16] text-white drop-shadow-xs"
                  >
                    {currentLanguage === 'te'
                      ? `నమస్కారం${farmerName ? ` ${farmerName} గారూ` : ''}! మీ పొలానికి తెలివైన సహచరుడు.`
                      : currentLanguage === 'hi'
                      ? `नमस्ते${farmerName ? ` ${farmerName} जी` : ''}! आपकी खेती का समझदार साथी।`
                      : `Namaste${farmerName ? `, ${farmerName}` : ''}! Your Farm Has a Smarter Companion.`}
                  </h1>

                  <p className="text-sm sm:text-base text-[#E5EFE5]/95 leading-relaxed max-w-xl">
                    {currentLanguage === 'te'
                      ? 'మీ గొంతుతో ప్రశ్నలు అడగండి, పంట సమస్యలను తెలుసుకోండి, పొలం ఖర్చులు మరియు సాగు సలహాలను సులభంగా నిర్వహించండి.'
                      : currentLanguage === 'hi'
                      ? 'अपनी आवाज़ से सवाल पूछें, फसल समस्याओं को समझें, खेत का हिसाब रखें और कृषि मार्गदर्शन पाएं।'
                      : 'Ask questions, understand crop problems, manage your farm, and get agricultural guidance through your voice.'}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleStartConversation}
                      className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#D9AD55] hover:brightness-95 active:scale-[0.98] text-[#102F24] font-extrabold text-sm shadow-md transition inline-flex items-center gap-2"
                    >
                      <Mic className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {currentLanguage === 'te'
                          ? 'కిసాన్ వాయిస్‌తో మాట్లాడండి'
                          : currentLanguage === 'hi'
                          ? 'किसान वॉइस से बात करें'
                          : 'Talk to Kisan Voice'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveNav('farm')}
                      className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-white/14 hover:bg-white/22 backdrop-blur-xs text-white border border-white/25 font-bold text-sm transition inline-flex items-center gap-1.5"
                    >
                      <span>Explore My Farm</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D9AD55]" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Right Translucent Voice Orb Launch Module */}
                <div className="lg:col-span-4 flex lg:justify-end">
                  <div className="w-full sm:w-auto lg:w-full max-w-xs rounded-2xl bg-[#102F24]/75 backdrop-blur-md border border-white/20 p-4 flex sm:flex-row lg:flex-col items-center gap-3.5 shadow-lg">
                    <button
                      type="button"
                      onClick={handleStartConversation}
                      className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-br from-[#D9AD55] to-[#c4963c] hover:brightness-95 active:scale-95 text-[#102F24] font-extrabold shadow-lg transition flex flex-col items-center justify-center p-2 border-4 border-[#F8F6EF]/25 shrink-0"
                    >
                      <Mic className="w-7 h-7 sm:w-8 sm:h-8 mb-0.5 text-[#102F24]" aria-hidden="true" />
                      <span className="text-[11px] font-black uppercase tracking-wider leading-tight">
                        Start Voice
                      </span>
                    </button>
                    <div className="text-left lg:text-center min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9AD55] block">
                        Voice-First Ready
                      </span>
                      <p className="text-xs text-[#E5EFE5]/90 leading-snug mt-0.5">
                        {whisperReadyCount > 0
                          ? 'Online speech & Offline Whisper cached locally'
                          : connectivity.isOnline
                          ? 'Real-time voice listening + offline text fallback'
                          : 'Offline assistant ready in text & cached storage'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ASYMMETRIC BENTO-GRID DASHBOARD */}
            <section
              className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5"
              aria-label="Farm Intelligence Dashboard"
            >
              {/* 1. AI VOICE ASSISTANT SPOTLIGHT (Dark Forest Editorial Card) */}
              <div className="md:col-span-7 rounded-3xl bg-gradient-to-br from-[#102F24] via-[#143F30] to-[#176B45] text-white p-5 sm:p-6 border border-[#D9AD55]/25 shadow-md flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#D9AD55] text-[11px] font-bold">
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>AI Voice Assistant</span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                      Hands-free agronomic guidance in {langInfo.nativeName}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#E5EFE5]/85 leading-relaxed">
                      Ask about symptoms, irrigation schedules, soil nutrition, or speak farm purchases to update your ledger automatically.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartConversation}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#D9AD55] hover:brightness-95 text-[#102F24] font-extrabold text-xs shrink-0 inline-flex items-center gap-1.5 transition"
                  >
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Talk</span>
                  </button>
                </div>

                {/* Natural Spoken Example Chips */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {langInfo.sampleQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => askByVoice(q.text)}
                      className="min-h-[74px] p-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 text-left transition flex flex-col justify-between gap-1.5"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9AD55]">
                        {q.crop}
                      </span>
                      <span className="text-xs font-medium text-[#F8F6EF] leading-snug line-clamp-2">
                        “{q.text}”
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. MY CROPS (Image-Led Visual Card) */}
              <div className="md:col-span-5 kv-bento-card rounded-3xl overflow-hidden flex flex-col justify-between">
                {farmSummary && farmSummary.cropsPlanted.length > 0 ? (
                  <>
                    <div className="relative h-36 sm:h-40">
                      <SmartAgriImage
                        src={getCropThumbnail(farmSummary.cropsPlanted[0])}
                        alt={`${farmSummary.cropsPlanted[0]} cultivation`}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#102F24]/90 via-[#102F24]/30 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9AD55]">
                            My Crops • {farmSummary.totalLandAcres} Acres
                          </span>
                          <h2 className="text-base sm:text-lg font-extrabold leading-tight">
                            {farmSummary.cropsPlanted.join(', ')}
                          </h2>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-bold">
                          {farmSummary.activeFieldsCount} Field(s)
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#718078]">
                        {farmSummary.evaluations[0]?.currentCropStage
                          ? `Stage: ${farmSummary.evaluations[0].currentCropStage}`
                          : 'View ICAR crop plans & logs'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveNav('farm')}
                        className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#E5EFE5] hover:bg-[#d7e7d7] text-[#102F24] text-xs font-bold inline-flex items-center gap-1 transition"
                      >
                        <span>Inspect Farm</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-4 pb-2 flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#176B45]">
                          My Crops
                        </span>
                        <h2 className="text-base font-extrabold text-[#102F24]">
                          No crops registered yet
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveNav('farm')}
                        className="text-xs font-bold text-[#176B45] hover:underline"
                      >
                        Manage →
                      </button>
                    </div>
                    {/* Authentic 3-Crop Photo Strip */}
                    <div className="px-4 grid grid-cols-3 gap-2">
                      {[
                        { label: 'Cotton', img: '/images/crop-cotton.webp', prompt: 'I planted cotton 45 days ago. Leaves are turning yellow.' },
                        { label: 'Paddy', img: '/images/crop-paddy.webp', prompt: 'I want to grow paddy on 2 acres.' },
                        { label: 'Chilli', img: '/images/crop-chilli.webp', prompt: 'I have two acres in Guntur and I want to grow chilli.' }
                      ].map((c) => (
                        <button
                          key={c.label}
                          type="button"
                          onClick={() => askByVoice(c.prompt)}
                          className="group relative h-24 rounded-2xl overflow-hidden border border-[#102F24]/10 text-left"
                        >
                          <SmartAgriImage
                            src={c.img}
                            alt={`${c.label} crop`}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#102F24]/85 via-transparent to-transparent" />
                          <span className="absolute bottom-1.5 left-2 text-[11px] font-bold text-white">
                            {c.label}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="p-4 pt-3 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#718078]">
                        Tap a crop above or speak your acreage to create a plan.
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* 3. FARM HEALTH & WEATHER TELEMETRY */}
              <div className="md:col-span-6 kv-bento-card rounded-3xl p-5 space-y-3.5 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-[#E5EFE5] text-[#176B45]">
                      <Droplets className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-sm sm:text-base font-extrabold text-[#102F24]">
                        Farm Health &amp; Weather
                      </h2>
                      <p className="text-[11px] text-[#718078]">
                        Real-time conditions for {selectedDistrict}, {selectedState}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsLocationModalOpen(true)}
                    className="min-h-[36px] px-3 py-1 rounded-xl bg-[#F8F6EF] hover:bg-[#E5EFE5] text-[#102F24] text-xs font-bold border border-[#102F24]/10"
                  >
                    Change Region
                  </button>
                </div>

                <WeatherAdvisoryCard
                  state={selectedState}
                  district={selectedDistrict}
                  language={currentLanguage}
                  isOnline={connectivity.isOnline}
                />

                {farmSummary && farmSummary.evaluations.length > 0 ? (
                  <div className="p-3 rounded-2xl bg-[#E5EFE5]/60 border border-[#176B45]/20 text-xs text-[#102F24] flex items-center justify-between gap-2">
                    <span className="font-semibold truncate">
                      Active Crop Stage: <strong>{farmSummary.evaluations[0].crop}</strong> ({farmSummary.evaluations[0].currentCropStage})
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveNav('farm')}
                      className="text-[#176B45] font-bold shrink-0"
                    >
                      Details →
                    </button>
                  </div>
                ) : (
                  <div className="text-xs text-[#718078] flex items-center justify-between gap-2 px-1">
                    <span>No active disease alerts reported by you yet.</span>
                    <button
                      type="button"
                      onClick={() => askByVoice('I planted cotton 45 days ago. Leaves are turning yellow.')}
                      className="font-bold text-[#176B45] hover:underline shrink-0"
                    >
                      Run Crop Check →
                    </button>
                  </div>
                )}
              </div>

              {/* 4. INVENTORY SUMMARY */}
              <button
                type="button"
                onClick={() => setActiveNav('records')}
                className="md:col-span-3 kv-bento-card rounded-3xl p-5 text-left flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="p-2.5 rounded-2xl bg-[#E5EFE5] text-[#176B45]">
                    <Package className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F8F6EF] text-[#718078] border border-[#102F24]/10">
                    {totalInventoryItems} Item(s)
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#718078]">
                    Farm Inventory
                  </span>
                  <div className="text-2xl font-extrabold text-[#102F24] mt-0.5">
                    {fertRemaining} kg
                  </div>
                  <p className="text-xs text-[#718078] mt-1">
                    {totalInventoryItems > 0
                      ? 'Fertilizer recorded in IndexedDB stock'
                      : 'Speak “I purchased 20 kg of urea” to track stock'}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#176B45] inline-flex items-center gap-1">
                  Open Stock Ledger <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>

              {/* 5. PURCHASES & EXPENSES */}
              <button
                type="button"
                onClick={() => setActiveNav('records')}
                className="md:col-span-3 kv-bento-card rounded-3xl p-5 text-left flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="p-2.5 rounded-2xl bg-[#D9AD55]/20 text-[#102F24]">
                    <IndianRupee className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E5EFE5] text-[#176B45]">
                    Real Ledger
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#718078]">
                    Purchases &amp; Expenses
                  </span>
                  <div className="text-2xl font-extrabold text-[#102F24] mt-0.5">
                    ₹{farmSummary?.totalExpenditure ?? 0}
                  </div>
                  <p className="text-xs text-[#718078] mt-1">
                    Revenue: <strong className="text-[#176B45]">₹{farmSummary?.totalRevenue ?? 0}</strong>
                  </p>
                </div>
                <span className="text-xs font-bold text-[#176B45] inline-flex items-center gap-1">
                  View Finances <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>

              {/* 6. AGRICULTURAL KNOWLEDGE (Image-Led Advisory Hub) */}
              <div className="md:col-span-5 kv-bento-card rounded-3xl overflow-hidden flex flex-col justify-between">
                <div className="relative h-28 sm:h-32">
                  <SmartAgriImage
                    src="/images/farm-knowledge.webp"
                    alt="Agronomist closely examining healthy green crop foliage in morning sun"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#102F24]/90 via-[#102F24]/60 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 h-full p-4 flex flex-col justify-end text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9AD55]">
                      ICAR &amp; SAU Verified Library
                    </span>
                    <h2 className="text-base font-extrabold">Agricultural Knowledge Packs</h2>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold text-[#102F24]">
                    <span className="px-2.5 py-1 rounded-lg bg-[#E5EFE5]">Crop Protection</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#E5EFE5]">Nutrient Plans</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#F8F6EF] border border-[#102F24]/10">Irrigation</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#F8F6EF] border border-[#102F24]/10">
                      {downloadedPacks.length} Saved Offline
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPacksModalOpen(true)}
                    className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#102F24] hover:bg-[#143F30] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 transition"
                  >
                    <BookOpen className="w-4 h-4 text-[#D9AD55]" aria-hidden="true" />
                    <span>Browse Offline Knowledge Packs</span>
                  </button>
                </div>
              </div>

              {/* 7. RECENT CONVERSATIONS */}
              <div className="md:col-span-4 kv-bento-card rounded-3xl p-5 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-[#E5EFE5] text-[#176B45]">
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h2 className="text-sm sm:text-base font-extrabold text-[#102F24]">
                      Recent Conversations
                    </h2>
                  </div>
                  <span className="text-[11px] font-bold text-[#718078]">{turns.length} turns</span>
                </div>

                {recentTurn ? (
                  <div className="p-3 rounded-2xl bg-[#F8F6EF] border border-[#102F24]/10 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#176B45]">
                      {recentTurn.speaker === 'farmer' ? farmerName || 'You' : 'Kisan Voice'}
                    </span>
                    <p className="text-xs text-[#202D27] line-clamp-3 leading-relaxed">
                      {recentTurn.text}
                    </p>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-2xl bg-[#F8F6EF] border border-dashed border-[#102F24]/20 text-xs text-[#718078] leading-relaxed">
                    No conversation history yet. Introduce yourself — e.g. <strong>“My name is Ramesh”</strong> — or ask a crop question.
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setActiveNav('talk')}
                  className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#E5EFE5] hover:bg-[#d7e7d7] text-[#102F24] font-bold text-xs inline-flex items-center justify-center gap-1.5 transition"
                >
                  <span>{turns.length > 0 ? 'Continue Conversation' : 'Open Assistant'}</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* 8. OFFLINE READINESS */}
              <div className="md:col-span-3 kv-bento-card rounded-3xl p-5 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-[#102F24] text-[#D9AD55]">
                      <HardDrive className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#102F24]">Offline Readiness</h2>
                  </div>
                  <ShieldCheck className="w-4 h-4 text-[#53A66B]" aria-hidden="true" />
                </div>

                <ul className="space-y-1.5 text-xs text-[#202D27]">
                  <li className="flex items-center justify-between">
                    <span className="text-[#718078]">IndexedDB Storage</span>
                    <span className="font-bold text-[#176B45]">Active</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-[#718078]">Whisper WASM</span>
                    <span className={`font-bold ${whisperReadyCount > 0 ? 'text-[#176B45]' : 'text-[#718078]'}`}>
                      {whisperReadyCount > 0 ? 'Installed' : 'Not Installed'}
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-[#718078]">Sync Queue</span>
                    <span className="font-bold text-[#102F24]">{syncState.pendingCount} Pending</span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={() => setIsSettingsModalOpen(true)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#F8F6EF] hover:bg-[#E5EFE5] text-[#102F24] border border-[#102F24]/15 font-bold text-xs transition"
                >
                  Settings &amp; Models →
                </button>
              </div>
            </section>

            {/* National Kisan Call Centre Footer */}
            <div className="p-4 rounded-2xl bg-white border border-[#102F24]/12 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm shadow-xs">
              <div className="flex items-center gap-2.5 text-[#202D27]">
                <PhoneCall className="w-4 h-4 text-[#176B45] shrink-0" aria-hidden="true" />
                <span>
                  Need local agronomist verification? National Kisan Call Centre:{' '}
                  <strong className="text-[#102F24]">1800-180-1551</strong>
                </span>
              </div>
              <a
                href="tel:18001801551"
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#E5EFE5] hover:bg-[#d7e7d7] text-[#102F24] font-bold text-xs inline-flex items-center transition"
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
            {/* Editorial Agricultural Banner Header */}
            <div className="relative rounded-3xl overflow-hidden bg-[#102F24] text-white border border-[#102F24]/15 shadow-sm">
              <SmartAgriImage
                src={
                  farmSummary && farmSummary.cropsPlanted.length > 0
                    ? getCropThumbnail(farmSummary.cropsPlanted[0])
                    : '/images/farm-irrigation.webp'
                }
                alt="Cultivated farm field rows in morning light"
                className="w-full h-36 sm:h-44 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#102F24]/92 via-[#102F24]/70 to-[#102F24]/25" />
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9AD55]">
                    {selectedDistrict}, {selectedState}
                  </span>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-white">My Farm Overview</h1>
                  <p className="text-xs sm:text-sm text-[#E5EFE5]/90">
                    Verified local IndexedDB farm profile, acreage, active crops &amp; stage evaluations
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFarmDashboardOpen(true)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-xs border border-white/25 text-white text-xs font-bold"
                  >
                    Full Ledger Modal
                  </button>
                  <button
                    type="button"
                    onClick={handleStartConversation}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#D9AD55] hover:brightness-95 text-[#102F24] text-xs font-extrabold flex items-center gap-1.5"
                  >
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>Update via Voice</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="kv-bento-card p-4 sm:p-5 rounded-2xl">
                <span className="text-xs font-bold text-[#718078] uppercase">Farmer &amp; Region</span>
                <div className="text-lg font-extrabold text-[#102F24] mt-1">
                  {farmerName || 'Guest Session'}
                </div>
                <p className="text-xs text-[#718078] mt-0.5">{selectedDistrict}, {selectedState}</p>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-[#E5EFE5] border border-[#176B45]/25 shadow-xs">
                <span className="text-xs font-bold text-[#176B45] uppercase">Total Registered Land</span>
                <div className="text-lg font-extrabold text-[#102F24] mt-1">
                  {farmSummary?.totalLandAcres ?? 0} Acres
                </div>
                <p className="text-xs text-[#202D27]/80 mt-0.5">
                  {farmSummary?.activeFieldsCount ?? 0} field(s) • {farmSummary?.activeFarmsCount ?? 0} farm(s)
                </p>
              </div>
              <div className="kv-bento-card p-4 sm:p-5 rounded-2xl">
                <span className="text-xs font-bold text-[#718078] uppercase">Active Crops</span>
                <div className="text-lg font-extrabold text-[#102F24] mt-1 truncate">
                  {farmSummary && farmSummary.cropsPlanted.length > 0 ? farmSummary.cropsPlanted.join(', ') : 'None registered'}
                </div>
                <p className="text-xs text-[#718078] mt-0.5">Speak e.g. “I have 2 acres of chilli”</p>
              </div>
            </div>

            {farmSummary && farmSummary.evaluations.length > 0 ? (
              farmSummary.evaluations.map((ev, idx) => (
                <div key={idx} className="kv-bento-card p-5 rounded-2xl flex flex-col sm:flex-row gap-4 items-start">
                  <SmartAgriImage
                    src={getCropThumbnail(ev.crop)}
                    alt={`${ev.crop} cultivation`}
                    className="w-full sm:w-32 h-28 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-base font-extrabold text-[#102F24]">{ev.crop} — {ev.currentCropStage}</h2>
                      <span className="px-3 py-1 rounded-full bg-[#E5EFE5] text-[#176B45] text-xs font-bold">
                        Spent ₹{ev.actualSpent} / Est. ₹{ev.budgetEstimated}
                      </span>
                    </div>
                    <p className="text-sm text-[#202D27] leading-relaxed">
                      {currentLanguage === 'te' ? ev.summaryMessage.te : currentLanguage === 'hi' ? ev.summaryMessage.hi : ev.summaryMessage.en}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="kv-bento-card p-6 rounded-3xl text-center space-y-3">
                <div className="inline-flex p-3 rounded-2xl bg-[#E5EFE5] text-[#176B45]">
                  <Sprout className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="text-sm text-[#718078] max-w-lg mx-auto">
                  No crop plan registered yet. Say <strong className="text-[#102F24]">“I have two acres in Guntur and I want to grow chilli”</strong> to create a real ICAR stage plan.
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
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#102F24]">Farm Records &amp; Finances</h1>
                <p className="text-xs sm:text-sm text-[#718078]">
                  Real recorded inputs, expenses, sales &amp; offline synchronization queue
                </p>
              </div>
              <button
                type="button"
                onClick={() => syncManager.syncNow(true)}
                disabled={syncState.isSyncing}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#176B45] hover:bg-[#102F24] text-white text-xs font-bold flex items-center gap-2 disabled:opacity-50"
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="kv-bento-card p-4 sm:p-5 rounded-2xl">
                <span className="text-xs font-bold text-[#718078] uppercase">Total Expenditure</span>
                <div className="text-2xl font-extrabold text-[#202D27] mt-1">₹{farmSummary?.totalExpenditure ?? 0}</div>
                <p className="text-xs text-[#718078]">Verified purchases &amp; farm work</p>
              </div>
              <div className="kv-bento-card p-4 sm:p-5 rounded-2xl">
                <span className="text-xs font-bold text-[#718078] uppercase">Sales Revenue</span>
                <div className="text-2xl font-extrabold text-[#176B45] mt-1">₹{farmSummary?.totalRevenue ?? 0}</div>
                <p className="text-xs text-[#718078]">
                  Net: {(farmSummary?.profitLoss ?? 0) >= 0 ? '+' : '-'}₹{Math.abs(farmSummary?.profitLoss ?? 0)}
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-[#E5EFE5] border border-[#176B45]/25">
                <span className="text-xs font-bold text-[#176B45] uppercase">Sync Queue Status</span>
                <div className="text-lg font-extrabold text-[#102F24] mt-1 capitalize">
                  {syncState.globalStatus.replace(/_/g, ' ')}
                </div>
                <p className="text-xs text-[#202D27]/80">Pending: {syncState.pendingCount} • Conflicts: {syncState.conflictCount}</p>
              </div>
            </div>

            <div className="kv-bento-card rounded-3xl overflow-hidden">
              <div className="px-5 py-3.5 bg-[#E5EFE5]/65 border-b border-[#102F24]/10 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-[#102F24]">Inventory Stock Ledger</h2>
                <span className="text-[11px] text-[#718078]">Calculated from immutable transactions</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left">
                  <thead className="bg-[#F8F6EF] text-[#718078] text-[11px] uppercase border-b border-[#102F24]/10">
                    <tr>
                      <th className="p-3.5">Item</th>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5 text-right">In</th>
                      <th className="p-3.5 text-right">Used / Loss</th>
                      <th className="p-3.5 text-right">Closing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#102F24]/10">
                    {farmSummary && farmSummary.inventoryStock.length > 0 ? (
                      farmSummary.inventoryStock.map((item, idx) => (
                        <tr key={item.id || idx} className="hover:bg-[#F8F6EF]/60">
                          <td className="p-3.5 font-bold text-[#102F24]">{item.itemName}</td>
                          <td className="p-3.5 capitalize text-[#718078]">{item.category}</td>
                          <td className="p-3.5 text-right">
                            {+(item.openingStock + item.purchasedQuantity + item.returnedQuantity + item.transfersInQuantity).toFixed(2)} {item.unit}
                          </td>
                          <td className="p-3.5 text-right">
                            {+(item.usedQuantity + item.lossesQuantity + item.transfersOutQuantity).toFixed(2)} {item.unit}
                          </td>
                          <td className="p-3.5 text-right font-extrabold text-[#176B45]">
                            {item.recordedStock} {item.unit}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="p-7 text-center text-xs text-[#718078]">
                          No inventory records yet. Say “I purchased 20 kg of urea” to log an entry cleanly with confirmation.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="kv-bento-card rounded-3xl p-5 space-y-2.5">
              <h2 className="text-sm font-extrabold text-[#102F24]">Recent Farm Diary Entries</h2>
              {farmSummary && farmSummary.recentActivities.length > 0 ? (
                farmSummary.recentActivities.map((act) => (
                  <div key={act.id} className="p-3.5 rounded-xl bg-[#F8F6EF] border border-[#102F24]/10 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-[#102F24] capitalize">{act.activityType.replace(/_/g, ' ')}</span>
                      <span className="text-[#718078]"> — {act.crop} ({act.date})</span>
                      {act.notes && <p className="text-[#718078] mt-0.5">{act.notes}</p>}
                    </div>
                    {act.cost ? <span className="font-bold text-[#C64C4C]">₹{act.cost}</span> : null}
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#718078] py-2">No farm diary entries recorded yet.</p>
              )}
            </div>
          </div>
        )}

        {/* VIEW 5: MORE (SETTINGS, DIAGNOSTICS, KNOWLEDGE PACKS & REGION) */}
        {activeNav === 'more' && (
          <div className="space-y-4 max-w-3xl w-full mx-auto">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#102F24]">Tools, Knowledge &amp; Settings</h1>
              <p className="text-xs sm:text-sm text-[#718078]">
                Offline AI models, language preferences, diagnostics &amp; regional farm settings
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() => setIsSettingsModalOpen(true)}
                className="kv-bento-card min-h-[88px] p-4 rounded-2xl text-left flex items-center gap-3.5"
              >
                <span className="p-2.5 rounded-xl bg-[#102F24] text-[#D9AD55] shrink-0">
                  <Settings className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#102F24]">Voice Readiness &amp; Settings</h2>
                  <p className="text-xs text-[#718078]">Download Offline Whisper, mic test &amp; service health</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsPacksModalOpen(true)}
                className="kv-bento-card min-h-[88px] p-4 rounded-2xl text-left flex items-center gap-3.5"
              >
                <span className="p-2.5 rounded-xl bg-[#E5EFE5] text-[#176B45] shrink-0">
                  <Database className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#102F24]">Offline Knowledge Packs</h2>
                  <p className="text-xs text-[#718078]">{downloadedPacks.length} ICAR/SAU pack(s) saved locally</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsLanguageModalOpen(true)}
                className="kv-bento-card min-h-[88px] p-4 rounded-2xl text-left flex items-center gap-3.5"
              >
                <span className="p-2.5 rounded-xl bg-[#E5EFE5] text-[#176B45] shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#102F24]">Language ({langInfo.nativeName})</h2>
                  <p className="text-xs text-[#718078]">English, Telugu, Hindi &amp; regional registry</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsLocationModalOpen(true)}
                className="kv-bento-card min-h-[88px] p-4 rounded-2xl text-left flex items-center gap-3.5"
              >
                <span className="p-2.5 rounded-xl bg-[#E5EFE5] text-[#176B45] shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#102F24]">Region ({selectedDistrict})</h2>
                  <p className="text-xs text-[#718078]">{selectedState} • Weather &amp; regional advice</p>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={() => connectivityService.toggleSimulatedOffline()}
              className="w-full min-h-[52px] p-4 rounded-2xl bg-amber-50 border border-amber-200 text-left flex items-center justify-between gap-3"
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

            <div className="p-4 rounded-2xl bg-[#E5EFE5] border border-[#176B45]/20 flex items-start gap-3 text-xs text-[#202D27]">
              <Leaf className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Verified ICAR / SAU guidance only. Always verify pesticide sprays and severe outbreaks with your local Agricultural Officer or Kisan Call Centre (<strong>1800-180-1551</strong>).
              </span>
            </div>
          </div>
        )}
      </main>

      {/* Purpose-Built Mobile Fixed Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#102F24]/15 px-1.5 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] flex items-center justify-around shadow-xl"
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
                active ? 'text-[#102F24] bg-[#E5EFE5]' : 'text-[#718078]'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <span className={active ? 'text-[#176B45]' : 'text-[#718078]'}>{item.icon}</span>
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
