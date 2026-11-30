import React from 'react';
import { X, Check, Globe, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { LanguageCode } from '../types';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { t } from '../i18n/translations';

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
      aria-label={t(currentLanguage, 'langModal.title')}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[88vh] flex flex-col border border-[#102F24]/15 overflow-hidden">
        <div className="bg-[#102F24] text-white p-4 px-5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-white/10 text-[#D9AD55] border border-white/15">
              <Globe className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white">
                {t(currentLanguage, 'langModal.title')}
              </h2>
              <p className="text-xs text-[#E5EFE5]/80">
                {t(currentLanguage, 'langModal.subtitle')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#E5EFE5] hover:bg-white/10 transition"
            aria-label={t(currentLanguage, 'langModal.closeAria')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-amber-50 px-5 sm:px-6 py-2.5 border-b border-amber-200 text-xs text-amber-950 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
          <span>{t(currentLanguage, 'langModal.notice')}</span>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-2.5 flex-1">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = lang.code === currentLanguage;

            return (
              <button
                type="button"
                key={lang.code}
                onClick={() => {
                  onSelectLanguage(lang.code);
                  onClose();
                }}
                className={`w-full min-h-[68px] text-left p-3.5 rounded-2xl border transition flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'border-[#176B45] bg-[#E5EFE5]/80'
                    : 'border-[#102F24]/12 hover:border-[#176B45]/40 hover:bg-[#F8F6EF]'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#102F24] text-base">
                      {lang.nativeName}
                    </span>
                    <span className="text-xs text-[#718078] font-medium">
                      ({lang.name})
                    </span>

                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E5EFE5] text-[#176B45] border border-[#176B45]/20 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" /> {t(currentLanguage, 'langModal.verifiedBadge')}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2.5 text-[11px] text-[#718078]">
                    <span>
                      {t(currentLanguage, 'langModal.onlineAsr')}{' '}
                      <strong className={lang.onlineASR ? 'text-[#176B45]' : 'text-[#718078]'}>
                        {lang.onlineASR ? t(currentLanguage, 'langModal.yes') : t(currentLanguage, 'langModal.no')}
                      </strong>
                    </span>
                    <span>•</span>
                    <span>
                      {t(currentLanguage, 'langModal.offlineAsr')}{' '}
                      <strong className={lang.offlineASR ? 'text-[#176B45]' : 'text-amber-800'}>
                        {lang.offlineASR ? t(currentLanguage, 'langModal.local') : t(currentLanguage, 'langModal.textOffline')}
                      </strong>
                    </span>
                  </div>
                </div>

                {isSelected && (
                  <div className="h-7 w-7 rounded-full bg-[#102F24] text-[#D9AD55] flex items-center justify-center shrink-0">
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
