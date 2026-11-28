import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  Volume2,
  Database,
  MapPin,
  Globe,
  Wifi,
  WifiOff,
  Sparkles,
  ShieldCheck,
  PhoneCall,
  ChevronRight,
  BookOpen,
  HelpCircle,
  Play,
  RotateCcw,
  Trash2,
  MessageSquare,
  Tractor
} from 'lucide-react';
import {
  AgriculturalRecord,
  AudioState,
  ConnectivityState,
  ConversationState,
  ConversationTurn,
  KnowledgePack,
  LanguageCode,
  MasterConversationState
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
import { AudioManager } from './services/audio/audioManager';
import { SpeechRecognitionService } from './services/speech/speechRecognitionService';
import { SpeechSynthesisService } from './services/tts/speechSynthesisService';
import { ConversationEngine } from './services/conversation/conversationEngine';
import { connectivityService } from './services/connectivity/connectivityService';
import { indexedDbService } from './services/storage/indexedDbService';
import { getLanguageInfo } from './data/languages';
import { INDIAN_STATES } from './data/regions';

export const App: React.FC = () => {
  // App navigation state
  const [activeScreen, setActiveScreen] = useState<'home' | 'conversation'>('home');

  // Localization and Region
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('te');
  const [selectedState, setSelectedState] = useState<string>('Andhra Pradesh');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Guntur');

  // Modals state
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isPacksModalOpen, setIsPacksModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isFarmDashboardOpen, setIsFarmDashboardOpen] = useState(false);
  const [evidenceRecord, setEvidenceRecord] = useState<AgriculturalRecord | null>(null);

  // Connectivity
  const [connectivity, setConnectivity] = useState<ConnectivityState>(
    connectivityService.getState()
  );

  // Audio & Master Conversation State Machine
  const [audioState, setAudioState] = useState<AudioState>({
    masterState: 'IDLE',
    isListening: false,
    isSpeaking: false,
    isProcessing: false,
    isMuted: false,
    speechDetected: false,
    stateLabel: 'idle',
    errorMessage: null,
    audioLevel: 0
  });

  const [turns, setTurns] = useState<ConversationTurn[]>([]);
  const [liveInterimText, setLiveInterimText] = useState<string>('');
  const [liveFinalText, setLiveFinalText] = useState<string>('');
  const [downloadedPacks, setDownloadedPacks] = useState<KnowledgePack[]>([]);

  // Service instances & State Machine Tracking Refs
  const audioManagerRef = useRef<AudioManager>(new AudioManager());
  const speechRecognitionRef = useRef<SpeechRecognitionService>(new SpeechRecognitionService());
  const speechSynthesisRef = useRef<SpeechSynthesisService>(new SpeechSynthesisService());
  const conversationEngineRef = useRef<ConversationEngine>(
    new ConversationEngine('te', 'Andhra Pradesh', 'Guntur')
  );
  const conversationMasterStateRef = useRef<MasterConversationState>('IDLE');
  const isSessionActiveRef = useRef<boolean>(false);
  const isProcessingTurnRef = useRef<boolean>(false);
  const settlingTimerRef = useRef<number | null>(null);

  /**
   * Centralized Conversation State Transition Engine:
   * Enforces strict half-duplex turn-taking across:
   * IDLE -> LISTENING -> PROCESSING -> SPEAKING -> (Settling) -> LISTENING
   */
  const transitionState = (nextState: MasterConversationState, reason: string = '') => {
    const prevState = conversationMasterStateRef.current;
    conversationMasterStateRef.current = nextState;
    console.log(`[ConversationStateMachine] STATE: ${prevState} -> ${nextState} | Reason: "${reason}"`);

    // Synchronize speech recognition engine state
    speechRecognitionRef.current.setState(nextState);

    // Synchronize UI AudioState
    setAudioState((prev) => {
      const isListening = nextState === 'LISTENING';
      const isSpeaking = nextState === 'SPEAKING';
      const isProcessing = nextState === 'PROCESSING';

      let label: ConversationState = 'idle';
      if (nextState === 'LISTENING') label = 'listening';
      else if (nextState === 'PROCESSING') label = 'processing';
      else if (nextState === 'SPEAKING') label = 'speaking';
      else if (nextState === 'INTERRUPTED') label = 'interrupted';
      else if (nextState === 'ERROR') label = 'error';

      return {
        ...prev,
        masterState: nextState,
        isListening,
        isSpeaking,
        isProcessing,
        stateLabel: label,
        errorMessage: nextState === 'ERROR' ? prev.errorMessage : null
      };
    });
  };

  // Subscribe to connectivity changes & load initial data
  useEffect(() => {
    const unsubscribe = connectivityService.subscribe((state) => {
      setConnectivity(state);
    });

    // Load initial packs for dashboard
    indexedDbService.getDownloadedPacks().then((packs) => {
      setDownloadedPacks(packs);
    });

    // Restore saved conversation history if any
    indexedDbService.getRecentTurns().then((savedTurns) => {
      if (savedTurns && savedTurns.length > 0) {
        // Chronological order
        const sorted = [...savedTurns].sort((a, b) => a.timestamp - b.timestamp);
        sorted.forEach((t) => conversationEngineRef.current.addTurn(t));
        setTurns(sorted);
      }
    });

    return () => {
      unsubscribe();
      if (settlingTimerRef.current) {
        clearTimeout(settlingTimerRef.current);
      }
      audioManagerRef.current.stop();
      speechRecognitionRef.current.stop();
      speechSynthesisRef.current.cancel();
    };
  }, []);

  // Update conversation engine when language/region changes
  const handleSelectLanguage = (code: LanguageCode) => {
    setCurrentLanguage(code);
    conversationEngineRef.current.setLanguage(code);
    speechRecognitionRef.current.setLanguage(code);
  };

  const handleSelectLocation = (stateName: string, districtName: string) => {
    setSelectedState(stateName);
    setSelectedDistrict(districtName);
    conversationEngineRef.current.setLocation(stateName, districtName);
  };

  /**
   * Start Live Conversational Voicebot
   * Initiates continuous microphone capture, VAD, and controlled speech turn-taking.
   */
  const handleStartConversation = async () => {
    console.log('[TurnManager] Starting conversation session...');
    isSessionActiveRef.current = true;
    if (settlingTimerRef.current) {
      clearTimeout(settlingTimerRef.current);
      settlingTimerRef.current = null;
    }

    // 0. Unlock browser audio during explicit user interaction
    await speechSynthesisRef.current.unlockAudio();

    setAudioState((prev) => ({
      ...prev,
      stateLabel: 'requesting_permission',
      errorMessage: null
    }));

    try {
      // 1. Initialize real microphone capture and VAD with hardware echo cancellation
      await audioManagerRef.current.start(
        // Audio level callback (0-100) for real visualizer
        (level) => {
          setAudioState((prev) => ({
            ...prev,
            audioLevel: level
          }));
        },
        // Speech detected callback (Voice Activity Detection)
        (level) => {
          // Strictly ignore VAD triggers unless machine is in LISTENING state
          if (conversationMasterStateRef.current !== 'LISTENING') {
            return;
          }
          setAudioState((prev) => ({
            ...prev,
            speechDetected: true,
            stateLabel: 'speech_detected'
          }));
        }
      );

      // 2. Start continuous speech recognition in the selected language
      speechRecognitionRef.current.start(currentLanguage, {
        onTranscriptUpdate: (interim, finalSoFar) => {
          if (conversationMasterStateRef.current === 'LISTENING') {
            setLiveInterimText(interim);
            setLiveFinalText(finalSoFar);
          }
        },
        onTurnComplete: (fullText) => {
          handleFarmerSpeechComplete(fullText);
        },
        onError: (errMessage, isFatal) => {
          if (isFatal) {
            transitionState('ERROR', `stt_fatal_error: ${errMessage}`);
            setAudioState((prev) => ({
              ...prev,
              errorMessage: errMessage
            }));
          }
        },
        onStateChange: (state) => {
          if (conversationMasterStateRef.current === 'LISTENING') {
            setAudioState((prev) => ({
              ...prev,
              stateLabel: state === 'listening' ? 'listening' : state === 'transcribing' ? 'transcribing' : prev.stateLabel,
              isListening: true
            }));
          }
        }
      });

      transitionState('LISTENING', 'session_started');
      setActiveScreen('conversation');

      // 3. Greet farmer if conversation history is empty — SYNCHRONIZED DISPLAY & SPEECH
      if (conversationEngineRef.current.getHistory().length === 0) {
        let greeting = '';
        if (currentLanguage === 'te') {
          greeting = 'నమస్కారం! నేను కిసాన్ వాయిస్ వ్యవసాయ సహాయకుడిని. మీ పంటల సమస్యలు లేదా సలహాల గురించి అడగండి.';
        } else if (currentLanguage === 'hi') {
          greeting = 'नमस्ते! मैं किसान वॉइस कृषि सहायक हूँ। अपनी फसल, रोग या कीट के बारे में बताएं।';
        } else {
          greeting = 'Hello! I am Kisan Voice, your agricultural assistant. Please tell me about your crop problem.';
        }

        const greetingTurn: ConversationTurn = {
          id: 'turn-assistant-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          speaker: 'assistant',
          text: greeting,
          language: currentLanguage,
          timestamp: Date.now()
        };

        // Add to engine and display on screen immediately
        conversationEngineRef.current.addTurn(greetingTurn);
        setTurns(conversationEngineRef.current.getHistory());
        indexedDbService.saveTurn(greetingTurn);

        // Speak the EXACT visible greeting aloud
        speakAssistantResponse(greeting);
      }
    } catch (err) {
      console.error('[TurnManager] Failed to start conversation session:', err);
      transitionState('ERROR', 'mic_permission_denied');
      setAudioState((prev) => ({
        ...prev,
        isListening: false,
        stateLabel: 'error',
        errorMessage: 'Microphone permission denied or device not found. Please allow microphone access.'
      }));
    }
  };

  /**
   * Process completed farmer turn:
   * Enforces half-duplex sequence:
   * 1. Check duplicate/in-progress guard
   * 2. Immediately transition to PROCESSING
   * 3. Mute hardware mic and pause STT
   * 4. Generate AI response
   * 5. Transition to SPEAKING and play audio
   */
  const handleFarmerSpeechComplete = async (farmerText: string) => {
    // Guard against simultaneous or illegal state processing
    if (
      isProcessingTurnRef.current ||
      conversationMasterStateRef.current === 'PROCESSING' ||
      conversationMasterStateRef.current === 'SPEAKING'
    ) {
      console.warn(`[TurnManager] Dropped speech complete call: state=${conversationMasterStateRef.current}, inProgress=${isProcessingTurnRef.current}`);
      return;
    }

    isProcessingTurnRef.current = true;
    console.log(`[TurnManager] Farmer speech turn finalized: "${farmerText}"`);

    // 1. Transition to PROCESSING & isolate microphone immediately
    transitionState('PROCESSING', 'farmer_turn_complete');
    audioManagerRef.current.setMicrophoneEnabled(false);
    speechRecognitionRef.current.pauseRecognition('processing_turn');
    setLiveInterimText('');
    setLiveFinalText('');

    // 2. Create and store farmer turn with unique ID & explicit 'farmer' role
    const farmerTurn: ConversationTurn = {
      id: 'turn-farmer-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      speaker: 'farmer',
      text: farmerText,
      language: currentLanguage,
      timestamp: Date.now()
    };
    conversationEngineRef.current.addTurn(farmerTurn);
    indexedDbService.saveTurn(farmerTurn);

    // 3. Process through conversation intelligence engine
    const isOfflineMode = !connectivity.isOnline;
    const response = conversationEngineRef.current.processFarmerTurn(farmerText, isOfflineMode);

    // 4. Create and store assistant turn with unique ID & explicit 'assistant' role
    const assistantTurn: ConversationTurn = {
      id: 'turn-assistant-' + (Date.now() + 1) + '-' + Math.random().toString(36).slice(2, 6),
      speaker: 'assistant',
      text: response.responseText,
      language: currentLanguage,
      timestamp: Date.now() + 1,
      retrievedEvidence: response.retrievedEvidence
    };
    conversationEngineRef.current.addTurn(assistantTurn);
    indexedDbService.saveTurn(assistantTurn);

    const history = conversationEngineRef.current.getHistory();
    setTurns(history);

    if (response.retrievedEvidence) {
      setEvidenceRecord(response.retrievedEvidence);
    }

    isProcessingTurnRef.current = false;

    // 5. Speak response aloud with half-duplex turn-taking
    speakAssistantResponse(response.responseText);
  };

  /**
   * Speak Assistant response with half-duplex turn protection:
   * 1. Transitions to SPEAKING
   * 2. Mutes microphone hardware tracks and pauses STT
   * 3. Registers assistant text in echo filter
   * 4. On audio playback finish, waits 400ms settling delay
   * 5. Unmutes mic, starts fresh STT session, transitions to LISTENING
   */
  const speakAssistantResponse = (text: string) => {
    // 1. Set state to SPEAKING & ensure STT and mic are muted
    transitionState('SPEAKING', 'start_assistant_speech');
    audioManagerRef.current.setMicrophoneEnabled(false);
    speechRecognitionRef.current.pauseRecognition('assistant_speaking');
    speechRecognitionRef.current.registerAssistantResponse(text);

    speechSynthesisRef.current.speak(text, currentLanguage, {
      onStart: () => {
        transitionState('SPEAKING', 'tts_started');
        audioManagerRef.current.setMicrophoneEnabled(false);
      },
      onEnd: () => {
        console.log('[TurnManager] Assistant TTS finished. Audio settling delay (400ms)...');
        // Clear any previous settling timer
        if (settlingTimerRef.current) {
          clearTimeout(settlingTimerRef.current);
          settlingTimerRef.current = null;
        }

        // 400ms audio-settling delay to allow room reverb to completely decay
        settlingTimerRef.current = window.setTimeout(() => {
          if (!isSessionActiveRef.current) return;
          audioManagerRef.current.setMicrophoneEnabled(true);
          speechRecognitionRef.current.resumeRecognition('settled_listening');
          transitionState('LISTENING', 'audio_settled_resumed_listening');
          console.log('[TurnManager] Audio settled. Returned to LISTENING for next farmer turn.');
        }, 400);
      },
      onInterrupted: () => {
        console.log('[TurnManager] Assistant speech was cancelled/interrupted.');
        if (settlingTimerRef.current) {
          clearTimeout(settlingTimerRef.current);
          settlingTimerRef.current = null;
        }
        audioManagerRef.current.setMicrophoneEnabled(true);
        speechRecognitionRef.current.resumeRecognition('interrupted_resumed');
        transitionState('LISTENING', 'interrupted_resumed_listening');
      },
      onError: (errorMsg) => {
        console.warn('[TurnManager] Speech synthesis notice:', errorMsg);
        if (settlingTimerRef.current) {
          clearTimeout(settlingTimerRef.current);
          settlingTimerRef.current = null;
        }
        audioManagerRef.current.setMicrophoneEnabled(true);
        speechRecognitionRef.current.resumeRecognition('tts_error_resumed');
        transitionState('LISTENING', 'tts_error_resumed_listening');
      }
    });
  };

  /**
   * Manual Barge-in: Farmer taps "Stop Speaking"
   */
  const handleStopSpeaking = () => {
    if (settlingTimerRef.current) {
      clearTimeout(settlingTimerRef.current);
      settlingTimerRef.current = null;
    }
    speechSynthesisRef.current.cancel();
    audioManagerRef.current.setMicrophoneEnabled(true);
    speechRecognitionRef.current.resumeRecognition('manual_stop_speaking');
    transitionState('LISTENING', 'manual_stop_speaking');
  };

  /**
   * Replay last spoken response
   */
  const handleReplayLastResponse = async () => {
    await speechSynthesisRef.current.unlockAudio();
    const lastAssistantTurn = [...turns].reverse().find((t) => t.speaker === 'assistant');
    if (lastAssistantTurn) {
      speakAssistantResponse(lastAssistantTurn.text);
    }
  };

  /**
   * Replay a specific turn
   */
  const handleReplaySpecificTurn = async (text: string) => {
    await speechSynthesisRef.current.unlockAudio();
    speakAssistantResponse(text);
  };

  /**
   * Clear Chat History & Reset Agricultural Context
   */
  const handleClearChat = async () => {
    if (settlingTimerRef.current) {
      clearTimeout(settlingTimerRef.current);
      settlingTimerRef.current = null;
    }

    // 1. Cancel speech synthesis immediately
    speechSynthesisRef.current.cancel();

    // 2. Reset conversation engine context and history
    conversationEngineRef.current.resetContext();

    // 3. Clear IndexedDB stored history
    await indexedDbService.clearHistory();

    // 4. Reset React state
    setTurns([]);
    setLiveInterimText('');
    setLiveFinalText('');
    setEvidenceRecord(null);

    transitionState(isSessionActiveRef.current ? 'LISTENING' : 'IDLE', 'clear_chat');
  };

  /**
   * Mute / Unmute microphone
   */
  const handleToggleMute = () => {
    const nextMuted = !audioState.isMuted;
    if (nextMuted) {
      audioManagerRef.current.setMicrophoneEnabled(false);
      speechRecognitionRef.current.pauseRecognition('user_muted');
    } else {
      audioManagerRef.current.setMicrophoneEnabled(true);
      if (conversationMasterStateRef.current === 'LISTENING') {
        speechRecognitionRef.current.resumeRecognition('user_unmuted');
      }
    }

    setAudioState((prev) => ({
      ...prev,
      isMuted: nextMuted,
      stateLabel: nextMuted ? 'muted' : prev.stateLabel
    }));
  };

  /**
   * End Conversation Session
   * Shuts down microphone tracks, releases AudioContext, stops recognition, cancels speech.
   */
  const handleEndConversation = () => {
    if (settlingTimerRef.current) {
      clearTimeout(settlingTimerRef.current);
      settlingTimerRef.current = null;
    }
    isSessionActiveRef.current = false;
    isProcessingTurnRef.current = false;

    audioManagerRef.current.stop();
    speechRecognitionRef.current.stop();
    speechSynthesisRef.current.cancel();

    transitionState('IDLE', 'user_ended_conversation');

    setLiveInterimText('');
    setLiveFinalText('');
    setActiveScreen('home');
  };

  const langInfo = getLanguageInfo(currentLanguage);

  return (
    <div className="min-h-screen bg-[#f7faf5] text-[#0d2818] flex flex-col font-sans selection:bg-emerald-200">
      {/* Top Header */}
      <Header
        connectivity={connectivity}
        currentLanguage={currentLanguage}
        selectedState={selectedState}
        selectedDistrict={selectedDistrict}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
        onOpenPacksModal={() => setIsPacksModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onOpenFarmDashboardModal={() => setIsFarmDashboardOpen(true)}
        onToggleSimulatedOffline={() => {
          connectivityService.toggleSimulatedOffline();
        }}
      />

      {/* Main Home Screen */}
      {activeScreen === 'home' && (
        <main className="flex-1 max-w-4xl w-full mx-auto p-3.5 sm:p-6 space-y-5">
          {/* Hero Voicebot Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white p-5 sm:p-8 shadow-xl shadow-emerald-950/20">
            {/* Background subtle decorative aura */}
            <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>{connectivity.statusLabel}</span>
                </div>

                <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight font-serif leading-tight">
                  {currentLanguage === 'te'
                    ? 'మీ వ్యవసాయ ప్రశ్నలను సహజంగా మాట్లాడండి'
                    : currentLanguage === 'hi'
                    ? 'अपनी खेती से जुड़े सवाल बेझिझक बोलकर पूछें'
                    : 'Speak Naturally to Your Farm Voice Assistant'}
                </h2>

                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  {currentLanguage === 'te'
                    ? 'మీరు "నమస్కారం" అని పలకరించవచ్చు లేదా ప్రత్తి, వరి, మిరప వంటి పంట సమస్యలను మాట్లాడవచ్చు. ఆటోమేటిక్ వినికిడి మరియు మాట్లాడే సదుపాయం కలదు.'
                    : currentLanguage === 'hi'
                    ? 'आप "नमस्ते" कह सकते हैं या फसलों के रोग, कीट, खाद और पानी की समस्या बता सकते हैं। निरंतर बातचीत और स्वाभाविक आवाज़।'
                    : 'Say "Hi", "Are you there?", or discuss crop diseases, pests, fertilizers, and weather. Continuous voice turn-taking with zero repeated clicks.'}
                </p>

                {/* Error Banner if any */}
                {audioState.errorMessage && (
                  <div className="p-3 rounded-xl bg-red-900/60 border border-red-500/50 text-red-200 text-xs">
                    {audioState.errorMessage}
                  </div>
                )}
              </div>

              {/* Start Conversation Call to Action */}
              <div className="shrink-0 flex flex-col items-center">
                <button
                  onClick={handleStartConversation}
                  className="group relative flex items-center justify-center h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-200 text-emerald-950 font-black shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <span className="absolute inset-0 rounded-full bg-amber-400/40 animate-ping group-hover:opacity-75" />
                  <div className="relative flex flex-col items-center justify-center text-center p-2">
                    <Mic className="w-8 h-8 sm:w-9 sm:h-9 text-emerald-900 mb-0.5 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-emerald-950 leading-tight">
                      {currentLanguage === 'te'
                        ? 'మాట్లాడండి'
                        : currentLanguage === 'hi'
                        ? 'बात करें'
                        : 'Start Voice'}
                    </span>
                  </div>
                </button>
                <span className="text-[10px] sm:text-[11px] text-emerald-200/80 font-medium mt-2 text-center">
                  Controlled Turn-Taking • Echo Isolation Active
                </span>
              </div>
            </div>
          </div>

          {/* Active Conversation Quick Access if previous turns exist */}
          {turns.length > 0 && (
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-emerald-200 shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-emerald-950 truncate">
                    Active Session: {turns.length} message(s)
                  </h4>
                  <p className="text-[11px] text-stone-500 truncate">
                    Last: "{turns[turns.length - 1].text.slice(0, 50)}..."
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleClearChat}
                  className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-stone-600 hover:text-red-600 hover:bg-red-50 text-xs font-semibold transition"
                >
                  Clear
                </button>
                <button
                  onClick={() => setActiveScreen('conversation')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition shadow-xs"
                >
                  Resume
                </button>
              </div>
            </div>
          )}

          {/* Farm Manager & Voice Diary Quick Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-teal-500/10 border border-emerald-300/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-800 text-amber-300 shadow-xs shrink-0">
                <Tractor className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-extrabold text-emerald-950 flex items-center gap-1.5">
                  <span>
                    {currentLanguage === 'te'
                      ? 'వ్యక్తిగత ఫామ్ మేనేజర్ & వాయిస్ డైరీ'
                      : currentLanguage === 'hi'
                      ? 'व्यक्तिगत फार्म मैनेजर एवं वॉयस डायरी'
                      : 'Personal Farm Manager & Voice Diary'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    ICAR Verified
                  </span>
                </h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  {currentLanguage === 'te'
                    ? 'ఎకరా లెక్కలు, పంట ప్రణాళిక, విత్తనాలు, ఎరువుల ఖర్చులు, నిల్వలను మాటలతోనే నిర్వహించండి.'
                    : currentLanguage === 'hi'
                    ? 'जमीन, फसल योजना, बीज-खाद की खरीद, दैनिक उपयोग, खर्च और शेष स्टॉक की बोलकर निगरानी करें।'
                    : 'Track land acres, crop plan, seed & fertilizer usage, expenses and remaining inventory by voice.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setIsFarmDashboardOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-xs transition flex items-center gap-1.5"
              >
                <Tractor className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {currentLanguage === 'te'
                    ? 'ఫామ్ రికార్డులు'
                    : currentLanguage === 'hi'
                    ? 'फार्म रिकॉर्ड्स'
                    : 'Open Farm Manager'}
                </span>
              </button>
            </div>
          </div>

          {/* Live Agro-Weather & Advisory Card */}
          <WeatherAdvisoryCard
            state={selectedState}
            district={selectedDistrict}
            language={currentLanguage}
            isOnline={connectivity.isOnline}
          />

          {/* Quick Conversational & Agricultural Sample Prompts */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-emerald-700" />
                <span>
                  {currentLanguage === 'te'
                    ? 'రైతులు ఎక్కువగా మాట్లాడే అంశాలు'
                    : currentLanguage === 'hi'
                    ? 'किसानों द्वारा पूछे जाने वाले सवाल व संवाद'
                    : 'Natural Spoken Prompts'}
                </span>
              </h3>
              <span className="text-[11px] text-stone-500 font-medium">Tap to speak</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {langInfo.sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={async () => {
                    await handleStartConversation();
                    setTimeout(() => {
                      handleFarmerSpeechComplete(q.text);
                    }, 500);
                  }}
                  className="p-3.5 rounded-2xl bg-white hover:bg-emerald-50/80 border border-stone-200/80 hover:border-emerald-300 text-left transition shadow-xs flex flex-col justify-between group"
                >
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold mb-1.5">
                      {q.crop}
                    </span>
                    <p className="text-xs font-bold text-emerald-950 line-clamp-2 leading-relaxed">
                      "{q.text}"
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-emerald-700 font-semibold group-hover:translate-x-0.5 transition-transform">
                    <span>Ask this</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Offline Intelligence & Knowledge Pack Banner */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-100 text-emerald-800 shrink-0">
                <Database className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-emerald-950">
                  Offline Agricultural Intelligence
                </h4>
                <p className="text-xs text-stone-600">
                  {downloadedPacks.length} knowledge pack(s) installed on this device. Fully functional without internet.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsPacksModalOpen(true)}
              className="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs border border-emerald-200 shrink-0 transition"
            >
              Manage Packs ({downloadedPacks.length})
            </button>
          </div>

          {/* Government Helpline Referral */}
          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-center justify-between text-xs text-amber-950 gap-2">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-amber-800 shrink-0" />
              <span>
                National Kisan Call Centre: <strong>1800-180-1551</strong> (Toll-Free, 6 AM to 10 PM)
              </span>
            </div>
            <a
              href="tel:18001801551"
              className="font-bold text-amber-900 hover:underline shrink-0 text-xs"
            >
              Call 1800-180-1551
            </a>
          </div>
        </main>
      )}

      {/* Full-Screen Live Conversation Experience */}
      {activeScreen === 'conversation' && (
        <LiveConversation
          audioState={audioState}
          currentLanguage={currentLanguage}
          turns={turns}
          liveInterimText={liveInterimText}
          liveFinalText={liveFinalText}
          isOffline={!connectivity.isOnline}
          onToggleMute={handleToggleMute}
          onStopSpeaking={handleStopSpeaking}
          onReplayLastResponse={handleReplayLastResponse}
          onReplaySpecificTurn={handleReplaySpecificTurn}
          onClearChat={handleClearChat}
          onEndConversation={handleEndConversation}
          onViewEvidence={(record) => setEvidenceRecord(record)}
          onDirectAnswer={(text) => {
            speechSynthesisRef.current.unlockAudio();
            handleFarmerSpeechComplete(text);
          }}
        />
      )}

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
            indexedDbService.getDownloadedPacks().then((packs) => setDownloadedPacks(packs));
          }}
        />
      )}

      {isSettingsModalOpen && (
        <SettingsModal
          language={currentLanguage}
          onTestSpeakers={() => speechSynthesisRef.current.testSpeakers()}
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
          onVoiceQuery={async (text) => {
            setIsFarmDashboardOpen(false);
            await handleStartConversation();
            setTimeout(() => {
              handleFarmerSpeechComplete(text);
            }, 400);
          }}
          onClose={() => setIsFarmDashboardOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
