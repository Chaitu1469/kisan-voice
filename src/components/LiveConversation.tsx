import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Square,
  RotateCcw,
  ShieldCheck,
  Globe,
  WifiOff,
  Sparkles,
  ChevronRight,
  PhoneCall,
  Trash2,
  AlertTriangle,
  Play
} from 'lucide-react';
import {
  AgriculturalRecord,
  AudioState,
  ConversationTurn,
  LanguageCode
} from '../types';
import { LiveVisualizer } from './LiveVisualizer';
import { getLanguageInfo } from '../data/languages';

interface LiveConversationProps {
  audioState: AudioState;
  currentLanguage: LanguageCode;
  turns: ConversationTurn[];
  liveInterimText: string;
  liveFinalText: string;
  isOffline: boolean;
  onToggleMute: () => void;
  onStopSpeaking: () => void;
  onReplayLastResponse: () => void;
  onReplaySpecificTurn: (text: string) => void;
  onClearChat: () => void;
  onEndConversation: () => void;
  onViewEvidence: (record: AgriculturalRecord) => void;
  onDirectAnswer: (text: string) => void;
}

export const LiveConversation: React.FC<LiveConversationProps> = ({
  audioState,
  currentLanguage,
  turns,
  liveInterimText,
  liveFinalText,
  isOffline,
  onToggleMute,
  onStopSpeaking,
  onReplayLastResponse,
  onReplaySpecificTurn,
  onClearChat,
  onEndConversation,
  onViewEvidence,
  onDirectAnswer
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const langInfo = getLanguageInfo(currentLanguage);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [turns, liveInterimText, liveFinalText]);

  // Find latest evidence record
  const latestTurnWithEvidence = [...turns].reverse().find((t) => t.retrievedEvidence);
  const latestEvidence = latestTurnWithEvidence?.retrievedEvidence;

  return (
    <div className="fixed inset-0 z-40 bg-[#f7faf5] flex flex-col justify-between overflow-hidden">
      {/* Top Session Bar */}
      <div className="bg-white/90 backdrop-blur-md border-b border-emerald-900/10 px-3 sm:px-4 py-2.5 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <div className="min-w-0">
            <h2 className="text-xs sm:text-sm font-bold text-emerald-950 font-serif leading-tight truncate">
              Kisan Voice — Live Conversation
            </h2>
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-stone-500 truncate">
              <span className="font-semibold text-emerald-800">{langInfo.nativeName}</span>
              <span>•</span>
              <span className="truncate">{isOffline ? 'Offline Mode Active' : 'Real-Time Voice Assistant'}</span>
            </div>
          </div>
        </div>

        {/* Action Controls: Clear Chat & End Session */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setShowClearConfirm(true)}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl text-stone-600 hover:text-red-700 hover:bg-red-50 border border-stone-200 hover:border-red-200 text-xs font-semibold transition flex items-center gap-1"
            title="Clear conversation history and reset context"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear Chat</span>
          </button>

          <button
            onClick={onEndConversation}
            className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs border border-red-200 transition flex items-center gap-1 shadow-xs"
          >
            <Square className="w-3 h-3 fill-current" />
            <span>End Session</span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal for Clear Chat */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-5 border border-stone-200 space-y-4">
            <div className="flex items-center gap-2.5 text-amber-700">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="font-bold text-stone-900 text-sm">Clear Conversation?</h3>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              This will permanently delete all visible messages from the screen and device storage, and reset the current crop diagnostic context.
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-600 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowClearConfirm(false);
                  onClearChat();
                }}
                className="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs"
              >
                Yes, Clear Chat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Middle Scrollable Transcript & Dialog Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-3.5 max-w-2xl w-full mx-auto"
      >
        {/* Intro notice if first turn */}
        {turns.length === 0 && !liveInterimText && (
          <div className="py-8 text-center space-y-2">
            <div className="inline-flex p-3 rounded-full bg-emerald-100/60 text-emerald-800">
              <Mic className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="font-bold text-emerald-950 text-base">
              {currentLanguage === 'te'
                ? 'నేను వింటున్నాను... మాట్లాడండి'
                : currentLanguage === 'hi'
                ? 'मैं सुन रहा हूँ... बोलिए'
                : 'I am listening... Please speak naturally'}
            </h3>
            <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
              {currentLanguage === 'te'
                ? 'మీరు "హలో", "నమస్కారం", "బాగున్నారా" అని సాధారణంగా మాట్లాడవచ్చు లేదా ప్రత్తి, వరి, మిరప వంటి పంటల సమస్యలను అడగవచ్చు.'
                : currentLanguage === 'hi'
                ? 'आप "नमस्ते", "हाय", "आप कैसे हैं" पूछ सकते हैं या फसलों के रोग और कीट की समस्या बता सकते हैं।'
                : 'You can say "Hi", "Are you there?", "How are you?", or ask about yellow leaves, pests, and fertilizers.'}
            </p>
          </div>
        )}

        {/* Dialogue Turns */}
        {turns.map((turn) => {
          const isFarmer = turn.speaker === 'farmer';

          return (
            <div
              key={turn.id}
              className={`flex flex-col ${isFarmer ? 'items-end' : 'items-start'} animate-fade-in`}
            >
              <div className="text-[10px] font-semibold text-stone-500 mb-0.5 px-1">
                {isFarmer ? 'Farmer (You)' : 'Kisan Voice Assistant'}
              </div>

              <div
                className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-3.5 sm:p-4 shadow-xs text-xs sm:text-sm leading-relaxed ${
                  isFarmer
                    ? 'bg-emerald-800 text-white rounded-br-xs'
                    : 'bg-white border border-emerald-900/10 text-emerald-950 rounded-bl-xs'
                }`}
              >
                <p className="whitespace-pre-wrap">{turn.text}</p>

                {/* Assistant Turn Footer with Replay Button & Evidence Link */}
                {!isFarmer && (
                  <div className="mt-2.5 pt-2 border-t border-emerald-900/10 flex items-center justify-between gap-2">
                    {turn.retrievedEvidence ? (
                      <span className="text-[10px] sm:text-[11px] font-bold text-emerald-800 flex items-center gap-1 truncate">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span className="truncate">{turn.retrievedEvidence.sourceOrg}</span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-stone-400 font-medium">Spoken response</span>
                    )}

                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Individual Message Replay Button */}
                      <button
                        onClick={() => onReplaySpecificTurn(turn.text)}
                        className="p-1 rounded-md text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 transition"
                        title="Replay this answer aloud"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>

                      {turn.retrievedEvidence && (
                        <button
                          onClick={() => onViewEvidence(turn.retrievedEvidence!)}
                          className="text-[10px] sm:text-[11px] font-bold text-emerald-700 hover:text-emerald-900 hover:underline flex items-center gap-0.5"
                        >
                          <span>Advisory</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Live In-Progress Transcribing Speech Bubble */}
        {(liveInterimText || liveFinalText) && (
          <div className="flex flex-col items-end animate-fade-in">
            <div className="text-[10px] font-semibold text-emerald-700 mb-0.5 px-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Transcribing farmer voice...
            </div>
            <div className="max-w-[88%] sm:max-w-[78%] rounded-2xl p-3.5 bg-emerald-700/90 text-white rounded-br-xs shadow-md border border-emerald-600 text-xs sm:text-sm">
              <p className="italic">
                {liveFinalText} <span className="opacity-75">{liveInterimText}</span>
              </p>
            </div>
          </div>
        )}

        {/* Processing State Indicator */}
        {audioState.isProcessing && (
          <div className="flex items-center gap-2 text-stone-500 text-xs italic py-1 px-1">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.4s]" />
            </div>
            <span>Consulting agricultural knowledge base...</span>
          </div>
        )}

        {/* Error notification banner if any */}
        {audioState.errorMessage && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center justify-between gap-2">
            <span>{audioState.errorMessage}</span>
            <button
              onClick={onReplayLastResponse}
              className="px-2.5 py-1 bg-red-600 text-white font-bold rounded-lg text-[10px] shrink-0"
            >
              Replay Audio
            </button>
          </div>
        )}
      </div>

      {/* Persistent Agricultural Evidence Banner */}
      {latestEvidence && (
        <div className="max-w-2xl w-full mx-auto px-3 sm:px-4 pb-1">
          <button
            onClick={() => onViewEvidence(latestEvidence)}
            className="w-full p-2 sm:p-2.5 px-3 sm:px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-950 text-xs font-semibold flex items-center justify-between shadow-xs transition"
          >
            <div className="flex items-center gap-2 truncate">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span className="truncate">
                Verified: <strong>{latestEvidence.crop} — {latestEvidence.problemName.en}</strong>
              </span>
            </div>
            <span className="text-emerald-800 font-bold shrink-0 text-xs">Open Advisory →</span>
          </button>
        </div>
      )}

      {/* Bottom Audio Interaction Panel */}
      <div className="bg-white/95 backdrop-blur-md border-t border-emerald-900/10 p-3 sm:p-4 pb-5 sm:pb-6 shadow-xl">
        <div className="max-w-md mx-auto flex flex-col items-center">
          {/* Real Audio Visualizer */}
          <LiveVisualizer
            audioLevel={audioState.audioLevel}
            isListening={audioState.isListening}
            isSpeaking={audioState.isSpeaking}
            speechDetected={audioState.speechDetected}
            isMuted={audioState.isMuted}
          />

          {/* Voice Controls: Mute, Barge-In Stop Speaking, Replay */}
          <div className="flex items-center gap-3 sm:gap-4 mt-1">
            {/* Mute Button */}
            <button
              onClick={onToggleMute}
              className={`p-3 rounded-full transition shadow-xs border ${
                audioState.isMuted
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border-stone-200'
              }`}
              title={audioState.isMuted ? 'Unmute Microphone' : 'Mute Microphone'}
            >
              {audioState.isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Stop Speaking / Barge-In Manual Override */}
            <button
              onClick={onStopSpeaking}
              disabled={!audioState.isSpeaking}
              className={`px-4 py-2.5 rounded-full font-bold text-xs transition flex items-center gap-1.5 shadow-xs border ${
                audioState.isSpeaking
                  ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600 animate-pulse'
                  : 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed'
              }`}
              title="Stop assistant speech immediately (Barge-in)"
            >
              <VolumeX className="w-4 h-4" />
              <span>Stop Speaking</span>
            </button>

            {/* Replay Last Response */}
            <button
              onClick={onReplayLastResponse}
              disabled={turns.length === 0}
              className="p-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 transition shadow-xs disabled:opacity-40 disabled:cursor-not-allowed"
              title="Replay last spoken response"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Context & Conversational Test Chips */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-2.5 pt-2 border-t border-stone-200/60 w-full max-h-24 overflow-y-auto">
            <span className="text-[10px] text-stone-500 w-full text-center">
              Natural continuous voice active — or tap to test:
            </span>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'నాకు 2 ఎకరాల పొలం ఉంది' : currentLanguage === 'hi' ? 'मेरे पास 2 एकड़ जमीन है' : 'I have 2 acres of land')}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[11px] font-semibold text-emerald-800 border border-emerald-200"
            >
              "{currentLanguage === 'te' ? '2 ఎకరాల పొలం' : currentLanguage === 'hi' ? '2 एकड़ जमीन' : '2 Acres Farm'}"
            </button>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'నేను మిరప సాగు చేయాలనుకుంటున్నాను' : currentLanguage === 'hi' ? 'मैं मिर्च की खेती करना चाहता हूँ' : 'I want to cultivate chilli')}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[11px] font-semibold text-emerald-800 border border-emerald-200"
            >
              "{currentLanguage === 'te' ? 'మిరప సాగు ప్లాన్' : currentLanguage === 'hi' ? 'मिर्च योजना' : 'Chilli Plan'}"
            </button>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'నాకు ఎంత విత్తనం అవసరం?' : currentLanguage === 'hi' ? 'मुझे कितने बीज की आवश्यकता है?' : 'How much seed do I need?')}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[11px] font-semibold text-emerald-800 border border-emerald-200"
            >
              "{currentLanguage === 'te' ? 'విత్తనం ఎంత?' : currentLanguage === 'hi' ? 'बीज कितना?' : 'Seed Need?'}"
            </button>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'ఈరోజు నేను 2500 రూపాయలకు 5 కిలోల విత్తనాలు కొన్నాను' : currentLanguage === 'hi' ? 'मैंने आज 2500 रुपये में 5 किलो बीज खरीदा' : 'I purchased 5 kg seeds for 2500 today')}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[11px] font-semibold text-emerald-800 border border-emerald-200"
            >
              "{currentLanguage === 'te' ? 'విత్తనాల కొనుగోలు' : currentLanguage === 'hi' ? 'बीज खरीद' : 'Log Purchase'}"
            </button>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'ఈరోజు 3 కిలోల ఎరువు వేశాను' : currentLanguage === 'hi' ? 'आज 3 किलो खाद डाली' : 'Today I applied 3 kg fertilizer')}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[11px] font-semibold text-emerald-800 border border-emerald-200"
            >
              "{currentLanguage === 'te' ? '3 కిలోల ఎరువు వేసాను' : currentLanguage === 'hi' ? '3 किलो खाद' : 'Applied 3kg'}"
            </button>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'ఎరువు ఎంత మిగిలి ఉంది?' : currentLanguage === 'hi' ? 'कितनी खाद बची है?' : 'How much fertilizer is remaining?')}
              className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-[11px] font-semibold text-amber-800 border border-amber-200"
            >
              "{currentLanguage === 'te' ? 'ఎరువు నిల్వ ఎంత?' : currentLanguage === 'hi' ? 'खाद स्टॉक' : 'Stock Left?'}"
            </button>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'నేను ఎంత డబ్బు ఖర్చు చేశాను?' : currentLanguage === 'hi' ? 'मैंने कितना पैसा खर्च किया?' : 'How much money have I spent?')}
              className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-[11px] font-semibold text-amber-800 border border-amber-200"
            >
              "{currentLanguage === 'te' ? 'ఖర్చులు ఎంత?' : currentLanguage === 'hi' ? 'कुल खर्च' : 'Expenses?'}"
            </button>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'తర్వాత నేను ఏం చేయాలి?' : currentLanguage === 'hi' ? 'आगे मुझे क्या करना चाहिए?' : 'What should I do next?')}
              className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-[11px] font-semibold text-teal-800 border border-teal-200"
            >
              "{currentLanguage === 'te' ? 'తర్వాత ఏం చేయాలి?' : currentLanguage === 'hi' ? 'आगे क्या करें?' : 'Next Step?'}"
            </button>
            <button
              onClick={() => onDirectAnswer(currentLanguage === 'te' ? 'నమస్కారం' : currentLanguage === 'hi' ? 'नमस्ते' : 'Hi')}
              className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] font-semibold text-stone-700 border border-stone-200"
            >
              "{currentLanguage === 'te' ? 'నమస్కారం' : currentLanguage === 'hi' ? 'नमस्ते' : 'Hi'}"
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
