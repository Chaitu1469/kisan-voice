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
  Play
} from 'lucide-react';
import {
  AgriculturalRecord,
  AudioState,
  ConnectivityState,
  ConversationTurn,
  KnowledgePack,
  LanguageCode
} from './types';
import { Header } from './components/Header';
import { LiveConversation } from './components/LiveConversation';
import { EvidenceModal } from './components/EvidenceModal';
import { KnowledgePackManager } from './components/KnowledgePackManager';
import { StateDistrictSelector } from './components/StateDistrictSelector';
import { LanguageModal } from './components/LanguageModal';
import { SettingsModal } from './components/SettingsModal';
import { WeatherAdvisoryCard } from './components/WeatherAdvisoryCard';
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
  const [evidenceRecord, setEvidenceRecord] = useState<AgriculturalRecord | null>(null);

  // Connectivity
  const [connectivity, setConnectivity] = useState<ConnectivityState>(
    connectivityService.getState()
  );

  // Audio & Conversation State
  const [audioState, setAudioState] = useState<AudioState>({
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

  // Service instances
  const audioManagerRef = useRef<AudioManager>(new AudioManager());
  const speechRecognitionRef = useRef<SpeechRecognitionService>(new SpeechRecognitionService());
  const speechSynthesisRef = useRef<SpeechSynthesisService>(new SpeechSynthesisService());
  const conversationEngineRef = useRef<ConversationEngine>(
    new ConversationEngine('te', 'Andhra Pradesh', 'Guntur')
  );

  // Subscribe to connectivity changes
  useEffect(() => {
    const unsubscribe = connectivityService.subscribe((state) => {
      setConnectivity(state);
    });

    // Load initial packs for dashboard
    indexedDbService.getDownloadedPacks().then((packs) => {
      setDownloadedPacks(packs);
    });

    return () => {
      unsubscribe();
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
   * Tapping this initiates microphone capture, VAD, and real continuous voice turn-taking.
   */
  const handleStartConversation = async () => {
    setAudioState((prev) => ({
      ...prev,
      stateLabel: 'requesting_permission',
      errorMessage: null
    }));

    try {
      // 1. Initialize real microphone capture and VAD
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
          setAudioState((prev) => {
            // Check for Barge-in: If assistant is speaking and farmer speaks, interrupt immediately!
            if (prev.isSpeaking) {
              console.log('Barge-in triggered by farmer voice! Cancelling assistant speech.');
              speechSynthesisRef.current.cancel();
              return {
                ...prev,
                isSpeaking: false,
                speechDetected: true,
                stateLabel: 'interrupted'
              };
            }
            return {
              ...prev,
              speechDetected: true,
              stateLabel: 'speech_detected'
            };
          });
        }
      );

      // 2. Start continuous speech recognition in the selected language
      speechRecognitionRef.current.start(currentLanguage, {
        onTranscriptUpdate: (interim, finalSoFar) => {
          setLiveInterimText(interim);
          setLiveFinalText(finalSoFar);
        },
        onTurnComplete: (fullText) => {
          handleFarmerSpeechComplete(fullText);
        },
        onError: (errMessage, isFatal) => {
          if (isFatal) {
            setAudioState((prev) => ({
              ...prev,
              errorMessage: errMessage,
              stateLabel: 'error'
            }));
          }
        },
        onStateChange: (state) => {
          setAudioState((prev) => ({
            ...prev,
            stateLabel: state === 'listening' ? 'listening' : state === 'transcribing' ? 'transcribing' : prev.stateLabel,
            isListening: state === 'listening' || state === 'transcribing'
          }));
        }
      });

      setAudioState((prev) => ({
        ...prev,
        isListening: true,
        stateLabel: 'listening'
      }));

      setActiveScreen('conversation');

      // Greet farmer in selected language if conversation history is empty
      if (conversationEngineRef.current.getHistory().length === 0) {
        let greeting = '';
        if (currentLanguage === 'te') {
          greeting = 'నమస్కారం! నేను కిసాన్ వాయిస్ వ్యవసాయ సహాయకుడిని. మీ పంటల సమస్యలు లేదా సలహాల గురించి అడగండి.';
        } else if (currentLanguage === 'hi') {
          greeting = 'नमस्ते! मैं किसान वॉइस कृषि सहायक हूँ। अपनी फसल, रोग या कीट के बारे में बताएं।';
        } else {
          greeting = 'Hello! I am Kisan Voice, your agricultural assistant. Please tell me about your crop problem.';
        }

        speakAssistantResponse(greeting);
      }
    } catch (err) {
      console.error('Failed to start conversation session:', err);
      setAudioState((prev) => ({
        ...prev,
        isListening: false,
        stateLabel: 'error',
        errorMessage: 'Microphone permission denied or device not found. Please allow microphone access.'
      }));
    }
  };

  /**
   * Process completed farmer turn
   */
  const handleFarmerSpeechComplete = (farmerText: string) => {
    setLiveInterimText('');
    setLiveFinalText('');

    setAudioState((prev) => ({
      ...prev,
      isProcessing: true,
      stateLabel: 'processing'
    }));

    // Process through conversation intelligence engine
    const isOfflineMode = !connectivity.isOnline;
    const response = conversationEngineRef.current.processFarmerTurn(farmerText, isOfflineMode);

    // Update conversation turns in UI
    setTurns(conversationEngineRef.current.getHistory());

    // If evidence was retrieved, save it
    if (response.retrievedEvidence) {
      setEvidenceRecord(response.retrievedEvidence);
    }

    setAudioState((prev) => ({
      ...prev,
      isProcessing: false
    }));

    // Speak response aloud to the farmer
    speakAssistantResponse(response.responseText);
  };

  /**
   * Speak Assistant response with natural Indic voice and barge-in support
   */
  const speakAssistantResponse = (text: string) => {
    setAudioState((prev) => ({
      ...prev,
      isSpeaking: true,
      stateLabel: 'speaking'
    }));

    speechSynthesisRef.current.speak(text, currentLanguage, {
      onStart: () => {
        setAudioState((prev) => ({
          ...prev,
          isSpeaking: true,
          stateLabel: 'speaking'
        }));
      },
      onEnd: () => {
        // Automatically return to listening mode! Farmer doesn't need to press microphone again!
        setAudioState((prev) => ({
          ...prev,
          isSpeaking: false,
          isListening: true,
          stateLabel: 'listening'
        }));
      },
      onInterrupted: () => {
        console.log('Assistant speech was interrupted by farmer');
        setAudioState((prev) => ({
          ...prev,
          isSpeaking: false,
          stateLabel: 'interrupted'
        }));
      }
    });
  };

  /**
   * Manual Barge-in: Farmer taps "Stop Speaking"
   */
  const handleStopSpeaking = () => {
    speechSynthesisRef.current.cancel();
    setAudioState((prev) => ({
      ...prev,
      isSpeaking: false,
      isListening: true,
      stateLabel: 'listening'
    }));
  };

  /**
   * Replay last spoken response
   */
  const handleReplayLastResponse = () => {
    const lastAssistantTurn = [...turns].reverse().find((t) => t.speaker === 'assistant');
    if (lastAssistantTurn) {
      speakAssistantResponse(lastAssistantTurn.text);
    }
  };

  /**
   * Mute / Unmute microphone
   */
  const handleToggleMute = () => {
    const nextMuted = !audioState.isMuted;
    if (nextMuted) {
      speechRecognitionRef.current.pauseRecognition();
    } else {
      speechRecognitionRef.current.resumeRecognition();
    }

    setAudioState((prev) => ({
      ...prev,
      isMuted: nextMuted,
      stateLabel: nextMuted ? 'muted' : 'listening'
    }));
  };

  /**
   * End Conversation Session
   * Shuts down microphone tracks, releases AudioContext, stops recognition, cancels speech.
   */
  const handleEndConversation = () => {
    audioManagerRef.current.stop();
    speechRecognitionRef.current.stop();
    speechSynthesisRef.current.cancel();

    setAudioState({
      isListening: false,
      isSpeaking: false,
      isProcessing: false,
      isMuted: false,
      speechDetected: false,
      stateLabel: 'idle',
      errorMessage: null,
      audioLevel: 0
    });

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
        onToggleSimulatedOffline={() => {
          connectivityService.toggleSimulatedOffline();
        }}
      />

      {/* Main Home Screen */}
      {activeScreen === 'home' && (
        <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 space-y-6">
          {/* Hero Voicebot Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white p-6 sm:p-8 shadow-xl shadow-emerald-950/20">
            {/* Background subtle decorative aura */}
            <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>
                    {connectivity.isOnline ? 'Online + Offline Ready' : '100% Offline Mode Active'}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif leading-tight">
                  {currentLanguage === 'te'
                    ? 'మీ వ్యవసాయ ప్రశ్నలను సహజంగా మాట్లాడండి'
                    : currentLanguage === 'hi'
                    ? 'अपनी खेती से जुड़े सवाल बेझिझक बोलकर पूछें'
                    : 'Speak Naturally to Your Farm Voice Assistant'}
                </h2>

                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  {currentLanguage === 'te'
                    ? 'ప్రత్తి ఆకు పసుపు రంగు మారడం, వరి అగ్గితెగులు, మిరప ఆకుముడత వంటి సమస్యలను ఒకేసారి మాట్లాడండి. మా అసిస్టెంట్ మీతో సహజంగా సంభాషిస్తుంది.'
                    : currentLanguage === 'hi'
                    ? 'कपास की पत्तियां पीली होना, धान का झुलसा या मिर्च का मुर्रा रोग — सिर्फ बोलें। इंटरनेट न होने पर भी यह ऑफलाइन काम करेगा।'
                    : 'Discuss crop diseases, pests, fertilizer dosage, irrigation and soil health in real time without typing.'}
                </p>

                {/* Error Banner if any */}
                {audioState.errorMessage && (
                  <div className="p-3 rounded-xl bg-red-900/60 border border-red-500/50 text-red-200 text-xs">
                    {audioState.errorMessage}
                  </div>
                )}
              </div>

              {/* Huge Start Conversation Call to Action */}
              <div className="shrink-0 flex flex-col items-center">
                <button
                  onClick={handleStartConversation}
                  className="group relative flex items-center justify-center h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-200 text-emerald-950 font-black shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  {/* Subtle pulsing rings around button */}
                  <span className="absolute inset-0 rounded-full bg-amber-400/40 animate-ping group-hover:opacity-75" />
                  <div className="relative flex flex-col items-center justify-center text-center p-2">
                    <Mic className="w-9 h-9 text-emerald-900 mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-950 leading-tight">
                      {currentLanguage === 'te'
                        ? 'మాట్లాడండి'
                        : currentLanguage === 'hi'
                        ? 'बात करें'
                        : 'Start Voice'}
                    </span>
                  </div>
                </button>
                <span className="text-[11px] text-emerald-200/80 font-medium mt-2">
                  Continuous Session • Barge-in Ready
                </span>
              </div>
            </div>
          </div>

          {/* Live Agro-Weather & Advisory Card */}
          <WeatherAdvisoryCard
            state={selectedState}
            district={selectedDistrict}
            language={currentLanguage}
            isOnline={connectivity.isOnline}
          />

          {/* Quick Sample Questions (Tap to start dialogue) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-emerald-700" />
                <span>
                  {currentLanguage === 'te'
                    ? 'రైతులు ఎక్కువగా అడిగే ప్రశ్నలు'
                    : currentLanguage === 'hi'
                    ? 'किसानों द्वारा पूछे जाने वाले प्रमुख सवाल'
                    : 'Common Spoken Questions'}
                </span>
              </h3>
              <span className="text-xs text-stone-500 font-medium">Tap any question to start</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
          <div className="p-4 rounded-2xl bg-white border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-800 shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-emerald-950">
                  Offline Agricultural Intelligence
                </h4>
                <p className="text-xs text-stone-600">
                  {downloadedPacks.length} knowledge pack(s) installed on this device. Works in remote fields with zero network.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsPacksModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs border border-emerald-200 shrink-0 transition"
            >
              Manage Packs ({downloadedPacks.length})
            </button>
          </div>

          {/* Government Helpline Referral */}
          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-center justify-between text-xs text-amber-950">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-amber-800 shrink-0" />
              <span>
                National Kisan Call Centre: <strong>1800-180-1551</strong> (Toll-Free, 6 AM to 10 PM)
              </span>
            </div>
            <a
              href="tel:18001801551"
              className="font-bold text-amber-900 hover:underline shrink-0"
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
          onEndConversation={handleEndConversation}
          onViewEvidence={(record) => setEvidenceRecord(record)}
          onDirectAnswer={(text) => handleFarmerSpeechComplete(text)}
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
    </div>
  );
};

export default App;
