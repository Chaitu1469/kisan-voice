import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Square,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  Trash2,
  AlertTriangle,
  Send,
  Tractor,
  Package,
  CheckCircle2,
  CloudUpload,
  RefreshCw,
  PanelRightOpen,
  PanelRightClose,
  Pencil,
  Pause,
  Play,
  Globe,
  User
} from 'lucide-react';
import {
  AgriculturalRecord,
  AudioState,
  ConversationTurn,
  FarmSummary,
  LanguageCode,
  SyncStateSummary
} from '../types';
import { LiveVisualizer } from './LiveVisualizer';
import { FormattedMessage } from './FormattedMessage';
import { BrandLogo } from './BrandLogo';
import { getLanguageInfo } from '../data/languages';
import {
  t,
  formatLocaleTime,
  translateActivityType,
  translateCropName,
  TranslationKey
} from '../i18n/translations';

interface LiveConversationProps {
  audioState: AudioState;
  currentLanguage: LanguageCode;
  farmerName?: string | null;
  turns: ConversationTurn[];
  liveInterimText: string;
  liveFinalText: string;
  isOffline: boolean;
  farmSummary: FarmSummary | null;
  syncState: SyncStateSummary;
  onToggleMute: () => void;
  onTogglePauseSpeaking?: () => void;
  onStopSpeaking: () => void;
  onRetryMicrophone?: () => void;
  onReplayLastResponse: () => void;
  onReplaySpecificTurn: (text: string) => void;
  onClearChat: () => void;
  onEndConversation: () => void;
  onStartVoiceSession?: () => void;
  onViewEvidence: (record: AgriculturalRecord) => void;
  onDirectAnswer: (text: string) => void;
  onChangeLanguage: () => void;
  onTriggerSync: () => void;
}

export const LiveConversation: React.FC<LiveConversationProps> = ({
  audioState,
  currentLanguage,
  farmerName,
  turns,
  liveInterimText,
  liveFinalText,
  isOffline,
  farmSummary,
  syncState,
  onToggleMute,
  onTogglePauseSpeaking,
  onStopSpeaking,
  onRetryMicrophone,
  onReplayLastResponse,
  onReplaySpecificTurn,
  onClearChat,
  onEndConversation,
  onStartVoiceSession,
  onViewEvidence,
  onDirectAnswer,
  onChangeLanguage,
  onTriggerSync
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [editingTurnId, setEditingTurnId] = useState<string | null>(null);
  const [editedTurnText, setEditedTurnText] = useState('');
  const [showMobileFarmPanel, setShowMobileFarmPanel] = useState(false);
  const langInfo = getLanguageInfo(currentLanguage);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [turns, liveInterimText, liveFinalText]);

  const latestTurnWithEvidence = [...turns].reverse().find((tItem) => tItem.retrievedEvidence);
  const latestEvidence = latestTurnWithEvidence?.retrievedEvidence;
  const isSessionActive = audioState.masterState !== 'IDLE';

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = textInput.trim();
    if (!cleaned) return;
    setTextInput('');
    onDirectAnswer(cleaned);
  };

  const fertRemaining =
    farmSummary?.inventoryStock
      .filter((i) => i.category === 'fertilizer')
      .reduce((sum, i) => sum + i.recordedStock, 0) ?? 0;

  const localizedTtsStatus = (() => {
    const raw = (audioState.ttsStatus || '').toLowerCase();
    if (!raw || raw === 'ready') return t(currentLanguage, 'tts.ready');
    if (raw.includes('offline')) return t(currentLanguage, 'tts.offlineReady');
    if (raw.includes('unavailable')) return t(currentLanguage, 'tts.unavailableNotice');
    if (raw.includes('available')) return t(currentLanguage, 'tts.available');
    return audioState.ttsStatus || t(currentLanguage, 'tts.ready');
  })();

  const syncStatusLabel = t(
    currentLanguage,
    `sync.state.${syncState.globalStatus}` as TranslationKey
  );

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#F8F6EF] rounded-3xl border border-[#102F24]/15 shadow-lg overflow-hidden">
      {/* Immersive Forest Green Assistant Session Header */}
      <div className="bg-gradient-to-r from-[#102F24] via-[#143F30] to-[#176B45] text-white px-3.5 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-2 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`h-2.5 w-2.5 rounded-full shrink-0 ${
              isOffline ? 'bg-[#D9AD55]' : 'bg-[#53A66B]'
            }`}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
                {t(currentLanguage, 'voice.assistantHeader')}
              </h2>
              {farmerName && (
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/15 text-[#F8F6EF] text-[11px] font-bold">
                  <User className="w-3 h-3 text-[#D9AD55]" aria-hidden="true" />
                  {farmerName}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#E5EFE5]/90 mt-0.5 whitespace-nowrap overflow-hidden">
              <button
                type="button"
                onClick={onChangeLanguage}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/20 font-bold text-[#D9AD55] transition shrink-0"
              >
                <Globe className="w-3 h-3" aria-hidden="true" />
                <span>{langInfo.nativeName}</span>
              </button>
              <span aria-hidden="true">•</span>
              <span className="font-medium text-white/85 truncate">{localizedTtsStatus}</span>
            </div>
          </div>
        </div>

        {/* Session Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowMobileFarmPanel(!showMobileFarmPanel)}
            className="md:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-white/15 text-[#F8F6EF] border border-white/15"
            title={t(currentLanguage, 'voice.toggleFarmAria')}
            aria-label={t(currentLanguage, 'voice.toggleFarmAria')}
          >
            {showMobileFarmPanel ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setShowClearConfirm(true)}
            className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-[#C64C4C]/80 text-[#F8F6EF] border border-white/15 text-xs font-semibold transition flex items-center gap-1"
            title={t(currentLanguage, 'voice.clearChatAria')}
            aria-label={t(currentLanguage, 'voice.clearChatAria')}
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t(currentLanguage, 'voice.clearChat')}</span>
          </button>

          {isSessionActive ? (
            <button
              type="button"
              onClick={onEndConversation}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#C64C4C] hover:brightness-110 text-white font-bold text-xs transition flex items-center gap-1.5 shadow-xs"
            >
              <Square className="w-3 h-3 fill-current" aria-hidden="true" />
              <span>{t(currentLanguage, 'voice.end')}</span>
            </button>
          ) : (
            onStartVoiceSession && (
              <button
                type="button"
                onClick={onStartVoiceSession}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#D9AD55] hover:brightness-95 text-[#102F24] font-extrabold text-xs transition flex items-center gap-1.5 shadow-xs"
              >
                <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t(currentLanguage, 'voice.startVoice')}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Clear Chat Confirmation Modal */}
      {showClearConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-chat-title"
        >
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-5 border border-[#102F24]/15 space-y-4">
            <div className="flex items-center gap-2.5 text-[#102F24]">
              <AlertTriangle className="w-5 h-5 text-[#D9AD55] shrink-0" aria-hidden="true" />
              <h3 id="clear-chat-title" className="font-bold text-base">
                {t(currentLanguage, 'voice.clearDialogTitle')}
              </h3>
            </div>
            <p className="text-sm text-[#718078] leading-relaxed">
              {t(currentLanguage, 'voice.clearDialogDesc')}
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-[#718078] hover:bg-[#F8F6EF]"
              >
                {t(currentLanguage, 'voice.cancel')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowClearConfirm(false);
                  onClearChat();
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#C64C4C] hover:opacity-90 text-white text-xs font-bold"
              >
                {t(currentLanguage, 'voice.clearChat')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Split Area: Conversation Stream + Desktop Farm Context Drawer */}
      <div className="flex-1 flex flex-col md:grid md:grid-cols-12 min-h-0 overflow-hidden relative">
        <div className="flex-1 md:col-span-7 lg:col-span-8 flex flex-col min-h-0 overflow-hidden bg-gradient-to-b from-[#E5EFE5]/40 via-[#F8F6EF] to-[#F8F6EF]">
          {(audioState.sttStatusMessage ||
            (audioState.ttsStatusMessage &&
              (audioState.ttsStatusMessage.includes('unavailable') ||
                audioState.ttsStatusMessage.includes('failed') ||
                audioState.ttsStatusMessage.includes('No offline')))) && (
            <div className="bg-amber-50 border-b border-amber-200 px-3 sm:px-5 py-2 text-xs text-amber-950 flex items-center gap-2 shrink-0">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span className="truncate">{audioState.sttStatusMessage || audioState.ttsStatusMessage}</span>
            </div>
          )}

          {/* Transcript Scroll Container */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-4 w-full max-w-3xl mx-auto"
          >
            {turns.length === 0 && !liveInterimText && (
              <div className="py-6 sm:py-10 px-4 text-center space-y-3.5">
                <div className="inline-flex p-4 rounded-3xl bg-gradient-to-br from-[#102F24] to-[#176B45] text-[#D9AD55] shadow-md">
                  <Mic className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#102F24]">
                    {t(currentLanguage, 'voice.emptyTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#718078] leading-relaxed">
                    {t(currentLanguage, 'voice.emptyDesc')}
                  </p>
                </div>
              </div>
            )}

            {turns.map((turn, idx) => {
              const isFarmer = turn.speaker === 'farmer';
              const isLatestFarmer = isFarmer && idx === turns.length - 1;

              return (
                <div
                  key={turn.id}
                  data-speaker={turn.speaker}
                  className={`flex flex-col ${isFarmer ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-2 mb-1.5 px-1">
                    {!isFarmer && <BrandLogo size="sm" className="!h-6 !w-6 !rounded-lg" />}
                    <span className="text-[11px] font-bold text-[#718078]">
                      {isFarmer
                        ? farmerName
                          ? t(currentLanguage, 'voice.farmerNamedYou', { name: farmerName })
                          : t(currentLanguage, 'voice.farmerYou')
                        : t(currentLanguage, 'brand.name')}
                    </span>
                    <span className="text-[10px] text-[#718078]/80">
                      {formatLocaleTime(turn.timestamp, currentLanguage)}
                    </span>
                    {turn.isOffline && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D9AD55]/20 text-[#102F24] font-bold border border-[#D9AD55]/40">
                        {t(currentLanguage, 'voice.offlineBadge')}
                      </span>
                    )}
                  </div>

                  <div
                    className={`max-w-[92%] sm:max-w-[84%] rounded-2xl p-3.5 sm:p-4 border ${
                      isFarmer
                        ? 'bg-[#E5EFE5] border-[#176B45]/25 text-[#202D27] rounded-br-sm shadow-xs'
                        : 'bg-white border-[#102F24]/12 text-[#202D27] rounded-bl-sm shadow-sm'
                    }`}
                  >
                    {editingTurnId === turn.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const corrected = editedTurnText.trim();
                          setEditingTurnId(null);
                          if (corrected) onDirectAnswer(corrected);
                        }}
                        className="space-y-2"
                      >
                        <input
                          type="text"
                          value={editedTurnText}
                          onChange={(e) => setEditedTurnText(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#176B45]/30 text-[#202D27] text-xs sm:text-sm outline-none"
                          autoFocus
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingTurnId(null)}
                            className="min-h-[36px] px-3 py-1 rounded-lg text-xs text-[#718078] hover:bg-[#F8F6EF]"
                          >
                            {t(currentLanguage, 'voice.cancel')}
                          </button>
                          <button
                            type="submit"
                            className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold bg-[#176B45] text-white"
                          >
                            {t(currentLanguage, 'voice.sendCorrection')}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <FormattedMessage text={turn.text} isFarmer={isFarmer} />
                    )}

                    {isFarmer && isLatestFarmer && editingTurnId !== turn.id && (
                      <div className="mt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingTurnId(turn.id);
                            setEditedTurnText(turn.text);
                          }}
                          className="text-[11px] text-[#176B45] hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Pencil className="w-3 h-3" aria-hidden="true" />
                          <span>{t(currentLanguage, 'voice.correctTranscript')}</span>
                        </button>
                      </div>
                    )}

                    {!isFarmer && (
                      <div className="mt-2.5 pt-2.5 border-t border-[#102F24]/10 flex items-center justify-between gap-2">
                        {turn.retrievedEvidence ? (
                          <span className="text-[11px] font-bold text-[#176B45] flex items-center gap-1.5 truncate">
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span className="truncate">{turn.retrievedEvidence.sourceOrg}</span>
                          </span>
                        ) : (
                          <span className="text-[11px] text-[#718078] font-medium">
                            {t(currentLanguage, 'voice.voiceAndTextGuidance')}
                          </span>
                        )}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onReplaySpecificTurn(turn.text)}
                            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#176B45] hover:bg-[#E5EFE5] transition"
                            title={t(currentLanguage, 'voice.replayAloud')}
                            aria-label={t(currentLanguage, 'voice.replayAloud')}
                          >
                            <Volume2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                          {turn.retrievedEvidence && (
                            <button
                              type="button"
                              onClick={() => onViewEvidence(turn.retrievedEvidence!)}
                              className="min-h-[36px] px-2.5 rounded-lg text-[11px] font-bold text-[#176B45] hover:bg-[#E5EFE5] flex items-center gap-0.5"
                            >
                              <span>{t(currentLanguage, 'voice.advisoryBtn')}</span>
                              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {(liveInterimText || liveFinalText) && (
              <div className="flex flex-col items-end">
                <div className="text-[11px] font-bold text-[#176B45] mb-1 px-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#53A66B]" aria-hidden="true" />
                  {t(currentLanguage, 'voice.liveTranscript')}
                </div>
                <div className="max-w-[90%] sm:max-w-[80%] rounded-2xl p-3 bg-[#E5EFE5] border border-[#176B45]/30 text-[#102F24] rounded-br-sm text-sm">
                  <p className="italic">
                    {liveFinalText} <span className="opacity-75">{liveInterimText}</span>
                  </p>
                </div>
              </div>
            )}

            {audioState.isProcessing && (
              <div className="flex items-center gap-2 text-[#176B45] text-xs font-semibold py-1 px-1">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>{t(currentLanguage, 'voice.findingGuidance')}</span>
              </div>
            )}

            {audioState.errorMessage && (
              <div
                className="p-3 rounded-xl bg-red-50 border border-[#C64C4C]/30 text-[#C64C4C] text-xs font-medium flex items-center justify-between gap-2"
                role="alert"
              >
                <span>{audioState.errorMessage}</span>
                {onRetryMicrophone && (
                  <button
                    type="button"
                    onClick={onRetryMicrophone}
                    className="min-h-[36px] px-3 py-1 rounded-lg bg-[#C64C4C] text-white font-bold text-xs shrink-0"
                  >
                    {t(currentLanguage, 'voice.retryMic')}
                  </button>
                )}
              </div>
            )}
          </div>

          {latestEvidence && (
            <div className="max-w-3xl w-full mx-auto px-3 sm:px-5 pb-2 shrink-0">
              <button
                type="button"
                onClick={() => onViewEvidence(latestEvidence)}
                className="w-full min-h-[42px] p-2 px-3.5 rounded-xl bg-[#E5EFE5] hover:bg-[#d7e8d7] border border-[#176B45]/25 text-[#102F24] text-xs font-semibold flex items-center justify-between transition"
              >
                <div className="flex items-center gap-2 truncate">
                  <ShieldCheck className="w-4 h-4 text-[#176B45] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {t(currentLanguage, 'voice.verifiedSourceLabel')}{' '}
                    <strong>
                      {translateCropName(latestEvidence.crop, currentLanguage)} —{' '}
                      {currentLanguage === 'te'
                        ? latestEvidence.problemName.te
                        : currentLanguage === 'hi'
                        ? latestEvidence.problemName.hi
                        : latestEvidence.problemName.en}
                    </strong>
                  </span>
                </div>
                <span className="text-[#176B45] font-bold shrink-0">{t(currentLanguage, 'voice.viewSteps')}</span>
              </button>
            </div>
          )}

          {/* Voice Control Deck + Text Fallback Input */}
          <div className="bg-gradient-to-b from-white to-[#F8F6EF] border-t border-[#102F24]/12 p-3 sm:p-4 shrink-0">
            <div className="max-w-2xl mx-auto flex flex-col items-center gap-2.5">
              <LiveVisualizer
                audioLevel={audioState.audioLevel}
                audioBands={audioState.audioBands}
                masterState={audioState.masterState}
                activeSpeechEngine={audioState.activeSpeechEngine}
                currentLanguage={currentLanguage}
                isListening={audioState.isListening}
                isSpeaking={audioState.isSpeaking}
                speechDetected={audioState.speechDetected}
                isMuted={audioState.isMuted}
                voiceInputAvailable={audioState.voiceInputAvailable}
                permissionError={audioState.errorMessage || audioState.sttStatusMessage}
                onToggleMic={isSessionActive ? onToggleMute : onStartVoiceSession}
              />

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={isSessionActive ? onToggleMute : onStartVoiceSession}
                  className={`min-h-[42px] px-3.5 py-1.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 border ${
                    audioState.isMuted
                      ? 'bg-[#D9AD55]/20 text-[#102F24] border-[#D9AD55]'
                      : 'bg-[#E5EFE5] hover:bg-[#d7e7d7] text-[#102F24] border-[#176B45]/25'
                  }`}
                >
                  {audioState.isMuted ? (
                    <>
                      <Mic className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                      <span>{t(currentLanguage, 'voice.resumeListening')}</span>
                    </>
                  ) : (
                    <>
                      <MicOff className="w-4 h-4 text-[#102F24]" aria-hidden="true" />
                      <span>{t(currentLanguage, 'voice.stopListening')}</span>
                    </>
                  )}
                </button>

                {onTogglePauseSpeaking && audioState.isSpeaking && (
                  <button
                    type="button"
                    onClick={onTogglePauseSpeaking}
                    className="min-h-[42px] px-3.5 py-1.5 rounded-xl bg-[#E5EFE5] text-[#102F24] border border-[#176B45]/25 font-bold text-xs flex items-center gap-1.5"
                  >
                    {audioState.isSpeechPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    <span>
                      {audioState.isSpeechPaused
                        ? t(currentLanguage, 'voice.resumeAudio')
                        : t(currentLanguage, 'voice.pause')}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onStopSpeaking}
                  disabled={!audioState.isSpeaking}
                  className={`min-h-[42px] px-3.5 py-1.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 border ${
                    audioState.isSpeaking
                      ? 'bg-[#D9AD55] hover:brightness-95 text-[#102F24] border-[#102F24]/20'
                      : 'bg-[#F8F6EF] text-[#718078]/65 border-[#102F24]/10 cursor-not-allowed'
                  }`}
                >
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                  <span>{t(currentLanguage, 'voice.stopSpeaking')}</span>
                </button>

                <button
                  type="button"
                  onClick={onReplayLastResponse}
                  disabled={turns.length === 0}
                  className="min-h-[42px] px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#E5EFE5] text-[#202D27] border border-[#102F24]/15 font-bold text-xs transition flex items-center gap-1.5 disabled:opacity-40"
                >
                  <RotateCcw className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                  <span>{t(currentLanguage, 'voice.repeatAnswer')}</span>
                </button>
              </div>

              <form onSubmit={handleTextSubmit} className="w-full flex items-center gap-2">
                <label htmlFor="kv-chat-input" className="sr-only">
                  {t(currentLanguage, 'voice.inputLabel')}
                </label>
                <input
                  id="kv-chat-input"
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={t(currentLanguage, 'voice.inputPlaceholder')}
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#102F24]/20 focus:border-[#176B45] focus:outline-none text-sm text-[#202D27]"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#176B45] hover:bg-[#102F24] text-white font-bold text-xs flex items-center gap-1.5 shrink-0 transition"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t(currentLanguage, 'voice.send')}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Tablet & Desktop Live Farm Intelligence Drawer */}
        <aside
          className={`${
            showMobileFarmPanel ? 'absolute inset-0 z-30 bg-white flex' : 'hidden'
          } md:flex md:col-span-5 lg:col-span-4 border-l border-[#102F24]/10 bg-white flex-col overflow-y-auto p-4 space-y-4`}
        >
          <div className="flex items-center justify-between border-b border-[#102F24]/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Tractor className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#102F24]">
                {t(currentLanguage, 'voice.liveFarmContext')}
              </h3>
            </div>
            <button
              type="button"
              onClick={onTriggerSync}
              className="flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#102F24]/15 bg-[#F8F6EF] text-[#202D27]"
            >
              {syncState.isSyncing ? (
                <RefreshCw className="w-3 h-3 animate-spin text-[#176B45]" aria-hidden="true" />
              ) : syncState.globalStatus === 'synchronized' ? (
                <CheckCircle2 className="w-3 h-3 text-[#176B45]" aria-hidden="true" />
              ) : (
                <CloudUpload className="w-3 h-3 text-amber-700" aria-hidden="true" />
              )}
              <span>{syncStatusLabel}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-[#E5EFE5]/80 border border-[#176B45]/20">
              <span className="text-[10px] text-[#176B45] font-bold uppercase block">
                {t(currentLanguage, 'voice.landAndCrops')}
              </span>
              <div className="text-base font-extrabold text-[#102F24] mt-0.5">
                {t(currentLanguage, 'farm.acresValue', { acres: farmSummary?.totalLandAcres ?? 0 })}
              </div>
              <span className="text-[11px] text-[#718078] truncate block">
                {farmSummary && farmSummary.cropsPlanted.length > 0
                  ? farmSummary.cropsPlanted.map((c) => translateCropName(c, currentLanguage)).join(', ')
                  : t(currentLanguage, 'voice.noCropRegistered')}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/15">
              <span className="text-[10px] text-[#718078] font-bold uppercase block">
                {t(currentLanguage, 'voice.finances')}
              </span>
              <div className="text-base font-extrabold text-[#202D27] mt-0.5">
                ₹{farmSummary?.totalExpenditure ?? 0}
              </div>
              <span className="text-[11px] text-[#176B45] font-semibold block">
                {t(currentLanguage, 'voice.revPrefix')} ₹{farmSummary?.totalRevenue ?? 0}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#102F24] uppercase">
              <span className="flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" /> {t(currentLanguage, 'voice.inventoryStock')}
              </span>
              <span className="text-[#176B45]">
                {t(currentLanguage, 'voice.fertShort')} {t(currentLanguage, 'bento.inventoryKg', { amount: fertRemaining })}
              </span>
            </div>
            {farmSummary && farmSummary.inventoryStock.length > 0 ? (
              <div className="space-y-1.5">
                {farmSummary.inventoryStock.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="p-2.5 rounded-xl bg-[#F8F6EF] border border-[#102F24]/10 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-[#102F24]">{item.itemName}</span>
                      <span className="text-[11px] text-[#718078] block">
                        {t(currentLanguage, 'voice.usedPrefix')} {item.usedQuantity} {item.unit}
                      </span>
                    </div>
                    <span className="font-extrabold text-[#176B45]">
                      {item.recordedStock} {item.unit}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/10 text-xs text-[#718078]">
                {t(currentLanguage, 'voice.noInventoryYet')}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-[#102F24] uppercase block">
              {t(currentLanguage, 'voice.recentActivity')}
            </span>
            {farmSummary && farmSummary.recentActivities.length > 0 ? (
              <div className="space-y-1.5">
                {farmSummary.recentActivities.slice(0, 4).map((act) => (
                  <div
                    key={act.id}
                    className="p-2.5 rounded-xl bg-[#F8F6EF] border border-[#102F24]/10 flex items-center justify-between text-xs"
                  >
                    <span className="font-semibold text-[#202D27] capitalize truncate">
                      {translateActivityType(act.activityType, currentLanguage)} — {translateCropName(act.crop, currentLanguage)}
                    </span>
                    <span className="text-[10px] text-[#718078] shrink-0">{act.date}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-[#F8F6EF] border border-[#102F24]/10 text-xs text-[#718078]">
                {t(currentLanguage, 'voice.noActivitiesYet')}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
