import React, { useEffect, useRef } from 'react';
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
  PhoneCall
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
  onEndConversation,
  onViewEvidence,
  onDirectAnswer
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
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
      <div className="bg-white/80 backdrop-blur-md border-b border-emerald-900/10 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <h2 className="text-sm font-bold text-emerald-950 font-serif leading-tight">
              Kisan Voice — Live Conversation
            </h2>
            <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
              <span className="font-semibold text-emerald-800">{langInfo.nativeName}</span>
              <span>•</span>
              <span>{isOffline ? 'Offline Intelligence Active' : 'Real-Time Voicebot'}</span>
            </div>
          </div>
        </div>

        {/* End Conversation Button */}
        <button
          onClick={onEndConversation}
          className="px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs border border-red-200 transition flex items-center gap-1"
        >
          <Square className="w-3.5 h-3.5 fill-current" />
          <span>End Session</span>
        </button>
      </div>

      {/* Middle Scrollable Transcript & Dialog Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 max-w-2xl w-full mx-auto"
      >
        {/* Intro notice if first turn */}
        {turns.length === 0 && !liveInterimText && (
          <div className="py-8 text-center space-y-2">
            <div className="inline-flex p-3 rounded-full bg-emerald-100/60 text-emerald-800">
              <Mic className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="font-bold text-emerald-950 text-base">
              {currentLanguage === 'te'
                ? 'నేను వింటున్నాను... మీ సమస్యను చెప్పండి'
                : currentLanguage === 'hi'
                ? 'मैं सुन रहा हूँ... अपनी समस्या बताएं'
                : 'I am listening... Please speak naturally'}
            </h3>
            <p className="text-xs text-stone-600 max-w-md mx-auto">
              {currentLanguage === 'te'
                ? 'ఉదాహరణ: "నా ప్రత్తి ఆకులు పసుపు రంగులోకి మారుతున్నాయి, ఏం చేయాలి?"'
                : currentLanguage === 'hi'
                ? 'उदाहरण: "कपास की पत्तियां पीली पड़ रही हैं, क्या उपाय करें?"'
                : 'Example: "My cotton leaves are turning yellow, what should I do?"'}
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
              <div className="text-[10px] font-semibold text-stone-500 mb-1 px-1">
                {isFarmer ? 'Farmer (You)' : 'Kisan Voice Assistant'}
              </div>

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 shadow-sm text-sm leading-relaxed ${
                  isFarmer
                    ? 'bg-emerald-800 text-white rounded-br-xs'
                    : 'bg-white border border-emerald-900/10 text-emerald-950 rounded-bl-xs'
                }`}
              >
                <p>{turn.text}</p>

                {/* Evidence Card inside Assistant Bubble */}
                {turn.retrievedEvidence && (
                  <div className="mt-3 pt-3 border-t border-emerald-900/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                      {turn.retrievedEvidence.sourceOrg}
                    </span>
                    <button
                      onClick={() => onViewEvidence(turn.retrievedEvidence!)}
                      className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 hover:underline flex items-center gap-0.5"
                    >
                      <span>View Full Advisory</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Live In-Progress Transcribing Speech Bubble */}
        {(liveInterimText || liveFinalText) && (
          <div className="flex flex-col items-end animate-fade-in">
            <div className="text-[10px] font-semibold text-emerald-700 mb-1 px-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Transcribing Farmer Speech...
            </div>
            <div className="max-w-[85%] rounded-2xl p-4 bg-emerald-700/90 text-white rounded-br-xs shadow-md border border-emerald-600">
              <p className="italic">
                {liveFinalText} <span className="opacity-75">{liveInterimText}</span>
              </p>
            </div>
          </div>
        )}

        {/* Processing State Indicator */}
        {audioState.isProcessing && (
          <div className="flex items-center gap-2 text-stone-500 text-xs italic py-2">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.4s]" />
            </div>
            <span>Consulting agricultural knowledge base...</span>
          </div>
        )}
      </div>

      {/* Persistent Agricultural Evidence Pill if available */}
      {latestEvidence && (
        <div className="max-w-2xl w-full mx-auto px-4 pb-2">
          <button
            onClick={() => onViewEvidence(latestEvidence)}
            className="w-full p-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-950 text-xs font-semibold flex items-center justify-between shadow-xs transition"
          >
            <div className="flex items-center gap-2 truncate">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span className="truncate">
                Verified Diagnosis: <strong>{latestEvidence.crop} — {latestEvidence.problemName.en}</strong>
              </span>
            </div>
            <span className="text-emerald-800 font-bold shrink-0">Open Advisory →</span>
          </button>
        </div>
      )}

      {/* Bottom Audio Interaction Panel */}
      <div className="bg-white/95 backdrop-blur-md border-t border-emerald-900/10 p-4 pb-6 shadow-xl">
        <div className="max-w-md mx-auto flex flex-col items-center">
          {/* Real Audio Visualizer */}
          <LiveVisualizer
            audioLevel={audioState.audioLevel}
            isListening={audioState.isListening}
            isSpeaking={audioState.isSpeaking}
            speechDetected={audioState.speechDetected}
            isMuted={audioState.isMuted}
          />

          {/* Core Voice Controls */}
          <div className="flex items-center gap-4 mt-2">
            {/* Mute / Unmute Button */}
            <button
              onClick={onToggleMute}
              className={`p-3 rounded-full transition shadow-sm border ${
                audioState.isMuted
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border-stone-200'
              }`}
              title={audioState.isMuted ? 'Unmute Microphone' : 'Mute Microphone'}
            >
              {audioState.isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Stop Speaking / Barge-in Override Button */}
            <button
              onClick={onStopSpeaking}
              disabled={!audioState.isSpeaking}
              className={`px-4 py-2.5 rounded-full font-bold text-xs transition flex items-center gap-1.5 shadow-sm border ${
                audioState.isSpeaking
                  ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600 animate-pulse'
                  : 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed'
              }`}
              title="Stop assistant speech immediately (Barge-in)"
            >
              <VolumeX className="w-4 h-4" />
              <span>Stop Speaking</span>
            </button>

            {/* Replay Last Spoken Response */}
            <button
              onClick={onReplayLastResponse}
              disabled={turns.length === 0}
              className="p-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 transition shadow-sm"
              title="Repeat last response"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Context Clarification Options (Optional tap shortcuts) */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-3 pt-2 border-t border-stone-200/60 w-full">
            <span className="text-[10px] text-stone-500 w-full text-center">
              Natural spoken turn-taking active — or tap to test:
            </span>
            <button
              onClick={() => onDirectAnswer('క్రింది ఆకులు మారాయి / Mostly lower leaves')}
              className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-emerald-100 text-[11px] font-semibold text-stone-700 border border-stone-200"
            >
              "Lower Leaves"
            </button>
            <button
              onClick={() => onDirectAnswer('అవును ఈనెలు ఆకుపచ్చగా ఉన్నాయి / Yes veins green')}
              className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-emerald-100 text-[11px] font-semibold text-stone-700 border border-stone-200"
            >
              "Veins Green"
            </button>
            <button
              onClick={() => onDirectAnswer('వరిలో అగ్గితెగులు / Rice Blast in Paddy')}
              className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-emerald-100 text-[11px] font-semibold text-stone-700 border border-stone-200"
            >
              "Rice Blast"
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
