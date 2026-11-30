import React from 'react';
import { Mic, MicOff, Volume2, AlertCircle } from 'lucide-react';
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
  permissionError?: string | null;
  onToggleMic?: () => void;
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
  voiceInputAvailable = true,
  permissionError,
  onToggleMic
}) => {
  // 24 vertical bars driven strictly by real Web Audio API frequency bins or measured RMS (zero fake idle bounce)
  const bars = Array.from({ length: 24 }).map((_, index) => {
    if (isMuted || !voiceInputAvailable || masterState === 'OFFLINE' || masterState === 'ERROR') {
      return 10;
    }
    if (isListening && audioBands && audioBands.length === 24 && audioLevel > 0) {
      return Math.min(100, Math.max(12, audioBands[index]));
    }
    const distFromCenter = Math.abs(index - 11.5) / 11.5;
    const factor = Math.cos(distFromCenter * (Math.PI / 2.3));
    if (isSpeaking) {
      return Math.round(28 * factor) + 18;
    }
    if (isListening && audioLevel > 0) {
      return Math.min(100, Math.max(12, Math.round(audioLevel * 1.15 * factor)));
    }
    return 10;
  });

  const getVisualStatusText = () => {
    if (permissionError && /permission|denied|notallowed/i.test(permissionError)) {
      return 'Microphone permission required';
    }
    if (isMuted) return 'Ready to talk (Muted)';
    if (masterState === 'INITIALIZING_AUDIO' || masterState === 'AUDIO_INITIALIZATION') {
      return 'Microphone permission required — Checking mic';
    }
    if (masterState === 'OFFLINE') {
      return activeSpeechEngine === 'offline_whisper' ? 'Offline listening' : 'Connection unavailable';
    }
    if (masterState === 'ERROR' || !voiceInputAvailable) {
      return 'Connection unavailable';
    }
    if (masterState === 'FINALIZING_TRANSCRIPT') {
      return activeSpeechEngine === 'offline_whisper' ? 'Offline processing' : 'Transcribing';
    }
    if (masterState === 'PROCESSING' || masterState === 'UNDERSTANDING') {
      return 'Understanding your question';
    }
    if (masterState === 'EXECUTING') {
      return 'Preparing answer';
    }
    if (masterState === 'AUDIO_SETTLING' || masterState === 'INTERRUPTED') {
      return 'Preparing microphone';
    }
    if (isSpeaking) return 'Speaking';
    if (speechDetected) {
      return activeSpeechEngine === 'offline_whisper' ? 'Offline processing' : 'Transcribing';
    }
    if (isListening) {
      return activeSpeechEngine === 'offline_whisper' ? 'Offline listening' : 'Listening';
    }
    return 'Ready to talk';
  };

  const engineBadgeLabel =
    activeSpeechEngine === 'offline_whisper'
      ? 'Offline Local Whisper'
      : activeSpeechEngine === 'online_server_stt'
      ? 'Server Audio STT'
      : activeSpeechEngine === 'text_only'
      ? 'Text Input Mode'
      : 'Online Browser Speech';

  const statusText = getVisualStatusText();
  const isErrorState = masterState === 'ERROR' || !voiceInputAvailable;

  return (
    <div className="flex flex-col items-center justify-center w-full gap-3 py-1">
      {/* Real-time Audio Waveform + Central Microphone Button Row */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3.5">
        {/* Central Tactile Microphone Button (>=56px target) */}
        <button
          type="button"
          onClick={onToggleMic}
          disabled={!onToggleMic}
          aria-label={isMuted ? 'Resume listening' : 'Stop listening'}
          className={`relative h-14 w-14 sm:h-16 sm:w-16 rounded-full flex items-center justify-center transition shadow-md shrink-0 border-2 ${
            isMuted
              ? 'bg-[#E8F1E8] text-[#123C2D] border-[#176B45]/30 hover:bg-[#dbe8db]'
              : isErrorState
              ? 'bg-red-50 text-[#C74747] border-[#C74747]/40'
              : isSpeaking
              ? 'bg-[#E6B85C] text-[#123C2D] border-[#123C2D]/20'
              : speechDetected
              ? 'bg-[#38A169] text-white border-[#123C2D]/20 ring-4 ring-[#38A169]/25'
              : isListening
              ? 'bg-[#176B45] text-white border-[#E6B85C]/70'
              : 'bg-[#123C2D] text-[#E6B85C] border-[#E6B85C]/50 hover:bg-[#176B45]'
          }`}
        >
          {isErrorState ? (
            <AlertCircle className="w-6 h-6" aria-hidden="true" />
          ) : isSpeaking ? (
            <Volume2 className="w-6 h-6" aria-hidden="true" />
          ) : isMuted ? (
            <MicOff className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Mic className="w-6 h-6" aria-hidden="true" />
          )}
        </button>

        {/* Live Web Audio Spectrum Waveform */}
        <div
          className="flex items-center justify-center gap-1 h-12 flex-1 max-w-xs w-full px-3 rounded-2xl bg-[#FAF9F4] border border-[#123C2D]/10"
          role="img"
          aria-label={`Audio visualizer: ${statusText}`}
        >
          {bars.map((height, i) => (
            <div
              key={i}
              style={{
                height: `${height}%`,
                transition: 'height 0.09s ease-out'
              }}
              className={`w-1.5 rounded-full ${
                isMuted || isErrorState
                  ? 'bg-[#6B776F]/30'
                  : isSpeaking
                  ? 'bg-[#E6B85C]'
                  : speechDetected
                  ? 'bg-[#38A169]'
                  : isListening
                  ? 'bg-[#176B45]/55'
                  : 'bg-[#123C2D]/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Honest Engine & State Status Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
            isErrorState
              ? 'bg-red-50 text-[#C74747] border-[#C74747]/30'
              : isSpeaking
              ? 'bg-amber-50 text-[#123C2D] border-[#E6B85C]'
              : speechDetected || isListening
              ? 'bg-[#E8F1E8] text-[#123C2D] border-[#176B45]/25'
              : 'bg-white text-[#25332D] border-[#123C2D]/15'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isErrorState
                ? 'bg-[#C74747]'
                : isSpeaking
                ? 'bg-[#E6B85C]'
                : speechDetected
                ? 'bg-[#38A169]'
                : isListening
                ? 'bg-[#176B45]'
                : 'bg-[#6B776F]'
            }`}
          />
          <span>{statusText}</span>
        </span>

        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#E8F1E8] text-[#123C2D] border border-[#176B45]/20">
          {engineBadgeLabel}
        </span>
      </div>
    </div>
  );
};
