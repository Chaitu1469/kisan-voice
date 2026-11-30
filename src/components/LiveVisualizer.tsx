import React from 'react';
import { MasterConversationState, SpeechEngineId } from '../types';

interface LiveVisualizerProps {
  audioLevel: number; // 0 to 100 from real Web Audio API AnalyserNode
  audioBands?: number[]; // 24 real frequency bins from AnalyserNode
  masterState?: MasterConversationState;
  activeSpeechEngine?: SpeechEngineId;
  isListening: boolean;
  isSpeaking: boolean;
  speechDetected: boolean;
  isMuted?: boolean;
  voiceInputAvailable?: boolean;
}

export const LiveVisualizer: React.FC<LiveVisualizerProps> = ({
  audioLevel,
  audioBands,
  masterState = 'IDLE',
  activeSpeechEngine = 'browser_web_speech',
  isListening,
  isSpeaking,
  speechDetected,
  isMuted = false,
  voiceInputAvailable = true
}) => {
  // Generate 24 visualizer bars strictly reflecting real Web Audio API frequency bins or measured RMS (zero Date.now/random)
  const bars = Array.from({ length: 24 }).map((_, index) => {
    if (isMuted || !voiceInputAvailable || masterState === 'OFFLINE' || masterState === 'ERROR') {
      return 8;
    }

    if (isListening && audioBands && audioBands.length === 24 && audioLevel > 0) {
      return Math.min(100, Math.max(10, audioBands[index]));
    }

    const distFromCenter = Math.abs(index - 11.5) / 11.5;
    const factor = Math.cos(distFromCenter * (Math.PI / 2.3));

    if (isSpeaking) {
      return Math.round(28 * factor) + 14;
    }

    if (isListening && audioLevel > 0) {
      return Math.min(100, Math.max(10, Math.round(audioLevel * 1.15 * factor)));
    }

    return 10;
  });

  const getVisualStatusText = () => {
    if (isMuted) return 'Muted — Ready';
    if (masterState === 'INITIALIZING_AUDIO' || masterState === 'AUDIO_INITIALIZATION') {
      return 'Initializing — Checking Microphone';
    }
    if (masterState === 'OFFLINE') return 'Ready (Offline Text / Cached Model)';
    if (masterState === 'ERROR' || !voiceInputAvailable) return 'Error — Voice Input Unavailable (Use Text Input)';
    if (masterState === 'FINALIZING_TRANSCRIPT') {
      return activeSpeechEngine === 'offline_whisper'
        ? 'Offline processing — Local Whisper Transcribing'
        : 'Transcribing — Finalizing Transcript';
    }
    if (masterState === 'PROCESSING' || masterState === 'UNDERSTANDING' || masterState === 'EXECUTING') {
      return 'Thinking — Generating Response';
    }
    if (masterState === 'AUDIO_SETTLING' || masterState === 'INTERRUPTED') {
      return 'Settling — Preparing Microphone';
    }
    if (isSpeaking) return 'Speaking — Audio Playing';
    if (speechDetected) {
      return activeSpeechEngine === 'offline_whisper'
        ? 'Offline processing — Capturing Local Speech'
        : 'Transcribing — Capturing Real Speech';
    }
    if (isListening) return 'Listening — Speak Naturally';
    return 'Ready';
  };

  const engineBadgeLabel =
    activeSpeechEngine === 'offline_whisper'
      ? 'Offline Local Whisper'
      : activeSpeechEngine === 'online_server_stt'
      ? 'Server Audio STT'
      : activeSpeechEngine === 'text_only'
      ? 'Text Input Mode'
      : 'Online Browser Speech';

  return (
    <div className="relative flex flex-col items-center justify-center p-4 sm:p-5 w-full max-w-md mx-auto">
      <div
        className={`absolute inset-0 rounded-full blur-3xl transition-opacity duration-300 pointer-events-none ${
          isSpeaking
            ? 'bg-amber-400/25 opacity-100 scale-110'
            : speechDetected
            ? 'bg-emerald-500/35 opacity-100 scale-125'
            : isListening
            ? 'bg-emerald-400/15 opacity-80'
            : 'bg-stone-300/10 opacity-30'
        }`}
      />

      <div className="relative z-10 flex items-center justify-center gap-1.5 h-24 w-full px-4">
        {bars.map((height, i) => (
          <div
            key={i}
            style={{
              height: `${height}%`,
              transition: isSpeaking ? 'height 0.12s ease-in-out' : 'height 0.08s ease-out'
            }}
            className={`w-2 rounded-full transition-colors duration-150 ${
              isMuted
                ? 'bg-stone-300'
                : isSpeaking
                ? 'bg-gradient-to-t from-amber-600 via-amber-400 to-yellow-300 shadow-sm'
                : speechDetected
                ? 'bg-gradient-to-t from-emerald-700 via-emerald-500 to-emerald-300 shadow-sm'
                : 'bg-emerald-800/40'
            }`}
          />
        ))}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            isMuted
              ? 'bg-stone-400'
              : isSpeaking
              ? 'bg-amber-500 animate-pulse'
              : speechDetected
              ? 'bg-emerald-500 animate-ping'
              : isListening
              ? 'bg-emerald-600 animate-pulse'
              : 'bg-stone-400'
          }`}
        />
        <span className="text-[11px] font-semibold tracking-wide uppercase text-stone-600">
          {getVisualStatusText()}
        </span>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
          {engineBadgeLabel}
        </span>
      </div>
    </div>
  );
};
