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

  const latestTurnWithEvidence = [...turns].reverse().find((t) => t.retrievedEvidence);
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

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#FAF9F4] rounded-2xl border border-[#123C2D]/12 shadow-sm overflow-hidden">
      {/* Top Voice Session Header Bar */}
      <div className="bg-white border-b border-[#123C2D]/10 px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`h-2.5 w-2.5 rounded-full shrink-0 ${
              isOffline ? 'bg-[#E6B85C]' : 'bg-[#38A169]'
            }`}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-[#123C2D] truncate">
                Kisan Voice — Live Assistant
              </h2>
              {farmerName && (
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8F1E8] text-[#123C2D] text-[11px] font-semibold">
                  <User className="w-3 h-3 text-[#176B45]" aria-hidden="true" />
                  {farmerName}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#6B776F]">
              <button
                type="button"
                onClick={onChangeLanguage}
                className="inline-flex items-center gap-1 font-bold text-[#176B45] hover:underline"
              >
                <Globe className="w-3 h-3" aria-hidden="true" />
                <span>{langInfo.nativeName}</span>
              </button>
              <span aria-hidden="true">•</span>
              <span className="font-medium text-[#25332D]">
                {audioState.ttsStatus || 'Ready'}
              </span>
            </div>
          </div>
        </div>

        {/* Session Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowMobileFarmPanel(!showMobileFarmPanel)}
            className="md:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[#E8F1E8] text-[#123C2D] border border-[#176B45]/20"
            title="Toggle Live Farm Context"
            aria-label="Toggle Live Farm Context"
          >
            {showMobileFarmPanel ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setShowClearConfirm(true)}
            className="min-h-[40px] px-2.5 py-1.5 rounded-xl text-[#6B776F] hover:text-[#C74747] hover:bg-red-50 border border-[#123C2D]/15 text-xs font-semibold transition flex items-center gap-1"
            title="Clear chat transcript"
            aria-label="Clear chat transcript"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Clear Chat</span>
          </button>

          {isSessionActive ? (
            <button
              type="button"
              onClick={onEndConversation}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-[#C74747] font-bold text-xs border border-[#C74747]/30 transition flex items-center gap-1.5"
            >
              <Square className="w-3 h-3 fill-current" aria-hidden="true" />
              <span>End</span>
            </button>
          ) : (
            onStartVoiceSession && (
              <button
                type="button"
                onClick={onStartVoiceSession}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#176B45] hover:bg-[#123C2D] text-white font-bold text-xs transition flex items-center gap-1.5"
              >
                <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Start Voice</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Clear Chat Confirmation Modal */}
      {showClearConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-chat-title"
        >
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-5 border border-[#123C2D]/15 space-y-4">
            <div className="flex items-center gap-2.5 text-amber-800">
              <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3 id="clear-chat-title" className="font-bold text-[#123C2D] text-base">
                Clear Conversation?
              </h3>
            </div>
            <p className="text-sm text-[#6B776F] leading-relaxed">
              This clears only the on-screen chat messages. Your farm records, crops, purchases, inventory, and expenses remain safely saved on this device.
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-[#6B776F] hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowClearConfirm(false);
                  onClearChat();
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#C74747] hover:opacity-90 text-white text-xs font-bold"
              >
                Clear Chat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Split Area: Conversation Stream + Desktop Farm Context Drawer */}
      <div className="flex-1 flex flex-col md:grid md:grid-cols-12 min-h-0 overflow-hidden relative">
        {/* Conversation Column */}
        <div className="flex-1 md:col-span-7 lg:col-span-8 flex flex-col min-h-0 overflow-hidden">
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
            className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-3.5 w-full max-w-3xl mx-auto"
          >
            {turns.length === 0 && !liveInterimText && (
              <div className="py-8 px-4 text-center space-y-3">
                <div className="inline-flex p-3.5 rounded-2xl bg-[#E8F1E8] text-[#176B45]">
                  <Mic className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h3 className="text-base font-bold text-[#123C2D]">
                    {currentLanguage === 'te'
                      ? 'మీ పంట లేదా పొలం గురించి మాట్లాడండి'
                      : currentLanguage === 'hi'
                      ? 'अपनी फसल या खेती के बारे में बोलें'
                      : 'Speak naturally in your language'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B776F]">
                    Ask about crop leaf issues, weather, irrigation, government schemes, or log purchases and expenses — by voice or text below.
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
                  <div className="flex items-center gap-2 mb-1 px-1">
                    {!isFarmer && <BrandLogo size="sm" className="!h-6 !w-6 !rounded-lg" />}
                    <span className="text-[11px] font-bold text-[#6B776F]">
                      {isFarmer ? `${farmerName ? `${farmerName} (You)` : 'Farmer (You)'}` : 'Kisan Voice'}
                    </span>
                    <span className="text-[10px] text-[#6B776F]/80">
                      {new Date(turn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {turn.isOffline && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-950 font-semibold">
                        Offline
                      </span>
                    )}
                  </div>

                  <div
                    className={`max-w-[92%] sm:max-w-[82%] rounded-2xl p-3.5 sm:p-4 border ${
                      isFarmer
                        ? 'bg-[#E8F1E8] border-[#176B45]/25 text-[#25332D] rounded-br-xs'
                        : 'bg-white border-[#123C2D]/12 text-[#25332D] rounded-bl-xs shadow-xs'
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
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#176B45]/30 text-[#25332D] text-xs sm:text-sm outline-none"
                          autoFocus
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingTurnId(null)}
                            className="min-h-[36px] px-3 py-1 rounded-lg text-xs text-[#6B776F] hover:bg-stone-100"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold bg-[#176B45] text-white"
                          >
                            Send Correction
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
                          <span>Correct transcript</span>
                        </button>
                      </div>
                    )}

                    {!isFarmer && (
                      <div className="mt-2.5 pt-2 border-t border-[#123C2D]/10 flex items-center justify-between gap-2">
                        {turn.retrievedEvidence ? (
                          <span className="text-[11px] font-bold text-[#176B45] flex items-center gap-1.5 truncate">
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span className="truncate">{turn.retrievedEvidence.sourceOrg}</span>
                          </span>
                        ) : (
                          <span className="text-[11px] text-[#6B776F] font-medium">Voice &amp; text response</span>
                        )}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onReplaySpecificTurn(turn.text)}
                            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#176B45] hover:bg-[#E8F1E8] transition"
                            title="Replay aloud"
                            aria-label="Replay this response aloud"
                          >
                            <Volume2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                          {turn.retrievedEvidence && (
                            <button
                              type="button"
                              onClick={() => onViewEvidence(turn.retrievedEvidence!)}
                              className="min-h-[36px] px-2 rounded-lg text-[11px] font-bold text-[#176B45] hover:bg-[#E8F1E8] flex items-center gap-0.5"
                            >
                              <span>Advisory</span>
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
                  <span className="w-2 h-2 rounded-full bg-[#38A169]" aria-hidden="true" />
                  Live Transcript
                </div>
                <div className="max-w-[90%] sm:max-w-[80%] rounded-2xl p-3 bg-[#E8F1E8] border border-[#176B45]/30 text-[#123C2D] rounded-br-xs text-sm">
                  <p className="italic">
                    {liveFinalText} <span className="opacity-75">{liveInterimText}</span>
                  </p>
                </div>
              </div>
            )}

            {audioState.isProcessing && (
              <div className="flex items-center gap-2 text-[#176B45] text-xs font-semibold py-1 px-1">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Understanding your question &amp; checking farm records...</span>
              </div>
            )}

            {audioState.errorMessage && (
              <div
                className="p-3 rounded-xl bg-red-50 border border-[#C74747]/30 text-[#C74747] text-xs font-medium flex items-center justify-between gap-2"
                role="alert"
              >
                <span>{audioState.errorMessage}</span>
                {onRetryMicrophone && (
                  <button
                    type="button"
                    onClick={onRetryMicrophone}
                    className="min-h-[36px] px-3 py-1 rounded-lg bg-[#C74747] text-white font-bold text-xs shrink-0"
                  >
                    Retry Mic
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
                className="w-full min-h-[44px] p-2.5 px-3.5 rounded-xl bg-[#E8F1E8] hover:bg-[#dceadd] border border-[#176B45]/25 text-[#123C2D] text-xs font-semibold flex items-center justify-between transition"
              >
                <div className="flex items-center gap-2 truncate">
                  <ShieldCheck className="w-4 h-4 text-[#176B45] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    Verified Source: <strong>{latestEvidence.crop} — {latestEvidence.problemName.en}</strong>
                  </span>
                </div>
                <span className="text-[#176B45] font-bold shrink-0">View Steps →</span>
              </button>
            </div>
          )}

          {/* Voice Control Deck + Offline-Safe Text Fallback */}
          <div className="bg-white border-t border-[#123C2D]/10 p-3 sm:p-4 shrink-0">
            <div className="max-w-2xl mx-auto flex flex-col items-center gap-2.5">
              <LiveVisualizer
                audioLevel={audioState.audioLevel}
                audioBands={audioState.audioBands}
                masterState={audioState.masterState}
                activeSpeechEngine={audioState.activeSpeechEngine}
                isListening={audioState.isListening}
                isSpeaking={audioState.isSpeaking}
                speechDetected={audioState.speechDetected}
                isMuted={audioState.isMuted}
                voiceInputAvailable={audioState.voiceInputAvailable}
                permissionError={audioState.errorMessage || audioState.sttStatusMessage}
                onToggleMic={isSessionActive ? onToggleMute : onStartVoiceSession}
              />

              {/* Voice Controls Row (44px+ touch targets) */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={isSessionActive ? onToggleMute : onStartVoiceSession}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 border ${
                    audioState.isMuted
                      ? 'bg-amber-50 text-amber-950 border-amber-300'
                      : 'bg-[#E8F1E8] hover:bg-[#dceadd] text-[#123C2D] border-[#176B45]/20'
                  }`}
                >
                  {audioState.isMuted ? (
                    <>
                      <Mic className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                      <span>Resume Listening</span>
                    </>
                  ) : (
                    <>
                      <MicOff className="w-4 h-4 text-[#123C2D]" aria-hidden="true" />
                      <span>Stop Listening</span>
                    </>
                  )}
                </button>

                {onTogglePauseSpeaking && audioState.isSpeaking && (
                  <button
                    type="button"
                    onClick={onTogglePauseSpeaking}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#E8F1E8] text-[#123C2D] border border-[#176B45]/25 font-bold text-xs flex items-center gap-1.5"
                  >
                    {audioState.isSpeechPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    <span>{audioState.isSpeechPaused ? 'Resume Audio' : 'Pause'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onStopSpeaking}
                  disabled={!audioState.isSpeaking}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 border ${
                    audioState.isSpeaking
                      ? 'bg-[#E6B85C] hover:brightness-95 text-[#123C2D] border-[#123C2D]/20'
                      : 'bg-[#FAF9F4] text-[#6B776F]/60 border-[#123C2D]/10 cursor-not-allowed'
                  }`}
                >
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                  <span>Stop Speaking</span>
                </button>

                <button
                  type="button"
                  onClick={onReplayLastResponse}
                  disabled={turns.length === 0}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF9F4] hover:bg-[#E8F1E8] text-[#25332D] border border-[#123C2D]/15 font-bold text-xs transition flex items-center gap-1.5 disabled:opacity-40"
                >
                  <RotateCcw className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
                  <span>Repeat Answer</span>
                </button>
              </div>

              {/* Text Input Fallback Bar */}
              <form onSubmit={handleTextSubmit} className="w-full flex items-center gap-2">
                <label htmlFor="kv-chat-input" className="sr-only">
                  Type a message or farm question
                </label>
                <input
                  id="kv-chat-input"
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={
                    currentLanguage === 'te'
                      ? 'ఇక్కడ టైప్ చేసి పంపండి (ఆఫ్‌లైన్‌లోనూ పనిచేస్తుంది)...'
                      : currentLanguage === 'hi'
                      ? 'यहाँ लिखकर भी पूछ सकते हैं (ऑफलाइन भी काम करता है)...'
                      : 'Type a farm question or command (works offline too)...'
                  }
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF9F4] border border-[#123C2D]/20 focus:border-[#176B45] focus:bg-white focus:outline-none text-sm text-[#25332D]"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#176B45] hover:bg-[#123C2D] text-white font-bold text-xs flex items-center gap-1.5 shrink-0 transition"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Tablet & Desktop Live Farm Intelligence Drawer */}
        <aside
          className={`${
            showMobileFarmPanel ? 'absolute inset-0 z-30 bg-white flex' : 'hidden'
          } md:flex md:col-span-5 lg:col-span-4 border-l border-[#123C2D]/10 bg-white flex-col overflow-y-auto p-4 space-y-4`}
        >
          <div className="flex items-center justify-between border-b border-[#123C2D]/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Tractor className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#123C2D]">
                Live Farm Context
              </h3>
            </div>
            <button
              type="button"
              onClick={onTriggerSync}
              className="flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#123C2D]/15 bg-[#FAF9F4] text-[#25332D]"
            >
              {syncState.isSyncing ? (
                <RefreshCw className="w-3 h-3 animate-spin text-[#176B45]" aria-hidden="true" />
              ) : syncState.globalStatus === 'synchronized' ? (
                <CheckCircle2 className="w-3 h-3 text-[#176B45]" aria-hidden="true" />
              ) : (
                <CloudUpload className="w-3 h-3 text-amber-700" aria-hidden="true" />
              )}
              <span className="capitalize">{syncState.globalStatus.replace(/_/g, ' ')}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-[#E8F1E8]/70 border border-[#176B45]/15">
              <span className="text-[10px] text-[#176B45] font-bold uppercase block">Land &amp; Crops</span>
              <div className="text-base font-extrabold text-[#123C2D] mt-0.5">
                {farmSummary?.totalLandAcres ?? 0} Acres
              </div>
              <span className="text-[11px] text-[#6B776F] truncate block">
                {farmSummary && farmSummary.cropsPlanted.length > 0
                  ? farmSummary.cropsPlanted.join(', ')
                  : 'No crop registered'}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#FAF9F4] border border-[#123C2D]/15">
              <span className="text-[10px] text-[#6B776F] font-bold uppercase block">Finances</span>
              <div className="text-base font-extrabold text-[#25332D] mt-0.5">
                ₹{farmSummary?.totalExpenditure ?? 0}
              </div>
              <span className="text-[11px] text-[#176B45] font-semibold block">
                Rev: ₹{farmSummary?.totalRevenue ?? 0}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#123C2D] uppercase">
              <span className="flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#176B45]" aria-hidden="true" /> Inventory Stock
              </span>
              <span className="text-[#176B45]">Fert: {fertRemaining} kg</span>
            </div>
            {farmSummary && farmSummary.inventoryStock.length > 0 ? (
              <div className="space-y-1.5">
                {farmSummary.inventoryStock.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="p-2.5 rounded-xl bg-[#FAF9F4] border border-[#123C2D]/10 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-[#123C2D]">{item.itemName}</span>
                      <span className="text-[11px] text-[#6B776F] block">
                        Used: {item.usedQuantity} {item.unit}
                      </span>
                    </div>
                    <span className="font-extrabold text-[#176B45]">
                      {item.recordedStock} {item.unit}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-[#FAF9F4] border border-[#123C2D]/10 text-xs text-[#6B776F]">
                No inventory entries recorded yet.
              </div>
            )}
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-[#123C2D] uppercase block">Recent Activity</span>
            {farmSummary && farmSummary.recentActivities.length > 0 ? (
              <div className="space-y-1.5">
                {farmSummary.recentActivities.slice(0, 4).map((act) => (
                  <div key={act.id} className="p-2.5 rounded-xl bg-[#FAF9F4] border border-[#123C2D]/10 text-xs">
                    <span className="font-bold text-[#176B45] capitalize">{act.activityType.replace(/_/g, ' ')}</span>
                    <span className="text-[#6B776F]"> — {act.crop} ({act.date})</span>
                    {act.notes && <p className="text-[11px] text-[#6B776F] truncate mt-0.5">{act.notes}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-[#FAF9F4] border border-[#123C2D]/10 text-xs text-[#6B776F]">
                No farm activities logged yet.
              </div>
            )}
          </div>

          {showMobileFarmPanel && (
            <button
              type="button"
              onClick={() => setShowMobileFarmPanel(false)}
              className="md:hidden min-h-[44px] w-full py-2.5 rounded-xl bg-[#123C2D] text-white font-bold text-xs"
            >
              Back to Conversation
            </button>
          )}
        </aside>
      </div>
    </div>
  );
};
