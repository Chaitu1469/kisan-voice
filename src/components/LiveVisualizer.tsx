import React from 'react';
import { Mic, MicOff, Volume2, AlertCircle } from 'lucide-react';
import { LanguageCode, MasterConversationState, SpeechEngineId } from '../types';
import { t } from '../i18n/translations';

interface LiveVisualizerProps {
  audioLevel: number; // 0 to 100 from real Web Audio API AnalyserNode
  audioBands?: number[]; // 24 real frequency bins from AnalyserNode
  masterState?: MasterConversationState;
  activeSpeechEngine?: SpeechEngineId;
  currentLanguage?: LanguageCode;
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
  currentLanguage = 'en',
  isListening,
  isSpeaking,
  speechDetected,
  isMuted = false,
  voiceInputAvailable = true,
  permissionError,
  onToggleMic
}) => {
  // 24 vertical bars driven strictly by real Web Audio API frequency bins or measured RMS
  const bars = Array.from({ length: 24 }).map((_, index) => {
    if (isMuted || !voiceInputAvailable || masterState === 'ERROR') {
      return 12;
    }
    if (isListening && audioBands && audioBands.length === 24 && audioLevel > 0) {
      return Math.min(100, Math.max(14, audioBands[index]));
    }
    const distFromCenter = Math.abs(index - 11.5) / 11.5;
    const factor = Math.cos(distFromCenter * (Math.PI / 2.3));
    if (isSpeaking) {
      return Math.round(32 * factor) + 20;
    }
    if (isListening && audioLevel > 0) {
      return Math.min(100, Math.max(14, Math.round(audioLevel * 1.15 * factor)));
    }
    return 14;
  });

  const getVisualStatusText = () => {
    if (permissionError && /permission|denied|notallowed/i.test(permissionError)) {
      return t(currentLanguage, 'viz.error');
    }
    if (masterState === 'ERROR' || (!voiceInputAvailable && activeSpeechEngine !== 'offline_whisper')) {
      return t(currentLanguage, 'viz.error');
    }
    if (masterState === 'OFFLINE') {
      return activeSpeechEngine === 'offline_whisper'
        ? t(currentLanguage, 'viz.offline')
        : t(currentLanguage, 'viz.error');
    }
    if (masterState === 'FINALIZING_TRANSCRIPT' || speechDetected) {
      return t(currentLanguage, 'viz.transcribing');
    }
    if (masterState === 'PROCESSING' || masterState === 'UNDERSTANDING' || masterState === 'EXECUTING') {
      return t(currentLanguage, 'viz.thinking');
    }
    if (isSpeaking) {
      return t(currentLanguage, 'viz.speaking');
    }
    if (isMuted) {
      return t(currentLanguage, 'viz.ready');
    }
    if (isListening || masterState === 'INITIALIZING_AUDIO' || masterState === 'AUDIO_INITIALIZATION') {
      return activeSpeechEngine === 'offline_whisper'
        ? t(currentLanguage, 'viz.offline')
        : t(currentLanguage, 'viz.listening');
    }
    return t(currentLanguage, 'viz.ready');
  };

  const engineBadgeLabel =
    activeSpeechEngine === 'offline_whisper'
      ? t(currentLanguage, 'viz.engineOfflineWhisper')
      : activeSpeechEngine === 'online_server_stt'
      ? t(currentLanguage, 'viz.engineServerStt')
      : activeSpeechEngine === 'text_only'
      ? t(currentLanguage, 'viz.engineTextOnly')
      : t(currentLanguage, 'viz.engineBrowserSpeech');

  const statusText = getVisualStatusText();
  const isErrorState =
    masterState === 'ERROR' ||
    Boolean(permissionError && /permission|denied|notallowed/i.test(permissionError)) ||
    (!voiceInputAvailable && activeSpeechEngine !== 'offline_whisper');

  const showActiveRing = !isMuted && !isErrorState && (speechDetected || isListening || isSpeaking);

  return (
    <div className="flex flex-col items-center justify-center w-full gap-2.5">
      {/* Immersive Central Microphone Orb + Waveform Row */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3.5">
        <div className="relative flex items-center justify-center shrink-0">
          {showActiveRing && (
            <span
              className={`absolute -inset-2 rounded-full border-2 ${
                isSpeaking
                  ? 'border-[#D9AD55]/50'
                  : speechDetected
                  ? 'border-[#53A66B]/60'
                  : 'border-[#176B45]/30'
              } pointer-events-none`}
              style={{
                transform: `scale(${1 + Math.min(0.18, audioLevel / 450)})`,
                transition: 'transform 0.12s ease-out'
              }}
              aria-hidden="true"
            />
          )}

          <button
            type="button"
            onClick={onToggleMic}
            disabled={!onToggleMic}
            aria-label={
              isMuted
                ? t(currentLanguage, 'voice.resumeListening')
                : isListening
                ? t(currentLanguage, 'voice.stopListening')
                : t(currentLanguage, 'voice.startVoice')
            }
            className={`relative h-16 w-16 sm:h-[68px] sm:w-[68px] rounded-full flex items-center justify-center transition shadow-md border-2 ${
              isMuted
                ? 'bg-[#E5EFE5] text-[#102F24] border-[#176B45]/35 hover:bg-[#d7e7d7]'
                : isErrorState
                ? 'bg-red-50 text-[#C64C4C] border-[#C64C4C]/45'
                : isSpeaking
                ? 'bg-gradient-to-br from-[#D9AD55] to-[#c4963c] text-[#102F24] border-[#102F24]/20 shadow-[#D9AD55]/25'
                : speechDetected
                ? 'bg-gradient-to-br from-[#53A66B] to-[#176B45] text-white border-[#D9AD55]/60 shadow-[#53A66B]/30'
                : isListening
                ? 'bg-gradient-to-br from-[#176B45] to-[#102F24] text-white border-[#D9AD55]/75'
                : 'bg-gradient-to-br from-[#143F30] to-[#102F24] text-[#D9AD55] border-[#D9AD55]/55 hover:brightness-110'
            }`}
          >
            {isErrorState ? (
              <AlertCircle className="w-7 h-7" aria-hidden="true" />
            ) : isSpeaking ? (
              <Volume2 className="w-7 h-7" aria-hidden="true" />
            ) : isMuted ? (
              <MicOff className="w-7 h-7" aria-hidden="true" />
            ) : (
              <Mic className="w-7 h-7" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Live Web Audio Spectrum Strip */}
        <div
          className="flex items-center justify-center gap-1 h-11 sm:h-12 w-full sm:w-auto sm:flex-1 shrink-0 max-w-xs px-3 rounded-2xl bg-[#102F24] border border-[#D9AD55]/25 shadow-inner"
          role="img"
          aria-label={t(currentLanguage, 'viz.aria', { status: statusText })}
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
                  ? 'bg-[#718078]/35'
                  : isSpeaking
                  ? 'bg-[#D9AD55]'
                  : speechDetected
                  ? 'bg-[#53A66B]'
                  : isListening
                  ? 'bg-[#53A66B]/75'
                  : 'bg-[#E5EFE5]/25'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Clear Farmer-Friendly Status Line + Honest Speech Engine Pill */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-center">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
            isErrorState
              ? 'bg-red-50 text-[#C64C4C] border-[#C64C4C]/35'
              : isSpeaking
              ? 'bg-[#D9AD55]/20 text-[#102F24] border-[#D9AD55]/70'
              : speechDetected || isListening
              ? 'bg-[#E5EFE5] text-[#102F24] border-[#176B45]/25'
              : 'bg-white text-[#202D27] border-[#102F24]/15'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full shrink-0 ${
              isErrorState
                ? 'bg-[#C64C4C]'
                : isSpeaking
                ? 'bg-[#D9AD55]'
                : speechDetected
                ? 'bg-[#53A66B]'
                : isListening
                ? 'bg-[#176B45]'
                : 'bg-[#718078]'
            }`}
          />
          <span>{statusText}</span>
        </span>

        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#102F24]/8 text-[#102F24] border border-[#102F24]/12">
          {engineBadgeLabel}
        </span>
      </div>
    </div>
  );
};
