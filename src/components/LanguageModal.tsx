import React from 'react';
import { X, Check, Globe, AlertCircle, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { LanguageCode } from '../types';
import { LANGUAGE_REGISTRY, SUPPORTED_LANGUAGES } from '../data/languages';

interface LanguageModalProps {
  currentLanguage: LanguageCode;
  onSelectLanguage: (code: LanguageCode) => void;
  onClose: () => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({
  currentLanguage,
  onSelectLanguage,
  onClose
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Select Language"
    >
      <div className="bg-white rounded-2xl shadow-xl max-w-xl w-full max-h-[88vh] flex flex-col border border-[#123C2D]/15 overflow-hidden">
        <div className="bg-[#FAF9F4] border-b border-[#123C2D]/10 p-4 px-5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#E8F1E8] text-[#176B45]">
              <Globe className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#123C2D]">
                Select Language
              </h2>
              <p className="text-xs text-[#6B776F]">
                Verified online &amp; offline speech capability per language
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#6B776F] hover:bg-[#E8F1E8] transition"
            aria-label="Close Language Modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-amber-50 px-5 sm:px-6 py-2.5 border-b border-amber-200 text-xs text-amber-950 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
          <span>
            Verified languages (<strong>English, Telugu, Hindi</strong>) are tested end-to-end; others show transparent status.
          </span>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-2.5 flex-1">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = lang.code === currentLanguage;
            const isFullyTested = lang.testedStatus === 'fully_tested';
            const isBeta = lang.testedStatus === 'beta_tested';

            return (
              <button
                type="button"
                key={lang.code}
                onClick={() => {
                  onSelectLanguage(lang.code);
                  onClose();
                }}
                className={`w-full min-h-[68px] text-left p-3.5 rounded-xl border transition flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'border-[#176B45] bg-[#E8F1E8]/70'
                    : 'border-[#123C2D]/12 hover:border-[#176B45]/40 hover:bg-[#FAF9F4]'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#123C2D] text-base">
                      {lang.nativeName}
                    </span>
                    <span className="text-xs text-[#6B776F] font-medium">
                      ({lang.name})
                    </span>

                    {isFullyTested ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E8F1E8] text-[#176B45] border border-[#176B45]/20 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" /> Verified
                      </span>
                    ) : isBeta ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-900 border border-amber-200">
                        Beta
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#FAF9F4] text-[#6B776F] border border-[#123C2D]/15">
                        Planned
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2.5 text-[11px] text-[#6B776F]">
                    <span>
                      Online ASR: <strong className={lang.onlineASR ? 'text-[#176B45]' : 'text-[#6B776F]'}>{lang.onlineASR ? 'Yes' : 'No'}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Offline ASR: <strong className={lang.offlineASR ? 'text-[#176B45]' : 'text-amber-800'}>{lang.offlineASR ? 'Local' : 'Text Offline'}</strong>
                    </span>
                  </div>
                </div>

                {isSelected && (
                  <div className="h-7 w-7 rounded-full bg-[#123C2D] text-[#E6B85C] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
