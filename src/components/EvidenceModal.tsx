import React from 'react';
import {
  X,
  ShieldCheck,
  ExternalLink,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Calendar,
  Building2
} from 'lucide-react';
import { AgriculturalRecord, LanguageCode } from '../types';
import { t, translateCategory, translateCropName } from '../i18n/translations';
import { getLocalizedStateName } from '../data/regions';

interface EvidenceModalProps {
  record: AgriculturalRecord | null;
  language: LanguageCode;
  onClose: () => void;
}

export const EvidenceModal: React.FC<EvidenceModalProps> = ({
  record,
  language,
  onClose
}) => {
  if (!record) return null;

  const problemTitle =
    language === 'te'
      ? record.problemName.te
      : language === 'hi'
      ? record.problemName.hi
      : record.problemName.en;

  const guidanceText =
    language === 'te'
      ? record.guidance.te
      : language === 'hi'
      ? record.guidance.hi
      : record.guidance.en;

  const precautionsList =
    language === 'te'
      ? record.practicalPrecautions.te
      : language === 'hi'
      ? record.practicalPrecautions.hi
      : record.practicalPrecautions.en;

  const symptomsList =
    language === 'te'
      ? record.symptoms.te
      : language === 'hi'
      ? record.symptoms.hi
      : record.symptoms.en;

  const checksList =
    language === 'te'
      ? record.diagnosticChecks.te
      : language === 'hi'
      ? record.diagnosticChecks.hi
      : record.diagnosticChecks.en;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={t(language, 'evidenceModal.badge')}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#102F24]/15">
        <div className="sticky top-0 bg-[#102F24] text-white p-4 px-5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-white/10 text-[#D9AD55] border border-white/15">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9AD55]">
                {t(language, 'evidenceModal.badge')}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-white leading-tight">
                {problemTitle}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#E5EFE5] hover:bg-white/10 transition"
            aria-label={t(language, 'evidenceModal.closeAria')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-sm">
          {/* Crop & Region Meta Card */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3.5 rounded-2xl bg-[#E5EFE5]/70 border border-[#176B45]/20 text-xs">
            <div>
              <span className="text-[#718078] block">{t(language, 'evidenceModal.crop')}</span>
              <span className="font-bold text-[#102F24]">{translateCropName(record.crop, language)}</span>
            </div>
            <div>
              <span className="text-[#718078] block">{t(language, 'evidenceModal.category')}</span>
              <span className="font-bold capitalize text-[#102F24]">
                {translateCategory(record.category, language)}
              </span>
            </div>
            <div>
              <span className="text-[#718078] block">{t(language, 'evidenceModal.states')}</span>
              <span className="font-bold text-[#102F24] truncate block">
                {getLocalizedStateName(record.state, language)}
              </span>
            </div>
            <div>
              <span className="text-[#718078] block">{t(language, 'evidenceModal.status')}</span>
              <span className="font-bold text-[#176B45] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" aria-hidden="true" /> {t(language, 'evidenceModal.verified')}
              </span>
            </div>
          </div>

          {/* Core Diagnostic Explanation */}
          <div>
            <h3 className="font-bold text-[#102F24] mb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              {t(language, 'evidenceModal.secGuidance')}
            </h3>
            <p className="text-[#202D27] leading-relaxed bg-[#F8F6EF] p-3.5 rounded-xl border border-[#102F24]/10">
              {guidanceText}
            </p>
          </div>

          {/* Diagnostic Checks Performed */}
          <div>
            <h3 className="font-bold text-[#102F24] mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              {t(language, 'evidenceModal.secChecks')}
            </h3>
            <ul className="space-y-1.5 pl-1">
              {checksList.map((check, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[#202D27]">
                  <span className="h-5 w-5 rounded-full bg-[#E5EFE5] text-[#102F24] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Symptoms */}
          <div>
            <h3 className="font-bold text-[#102F24] mb-1.5 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-[#D9AD55]" aria-hidden="true" />
              {t(language, 'evidenceModal.secSymptoms')}
            </h3>
            <ul className="space-y-1 text-[#202D27] pl-1">
              {symptomsList.map((symptom, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#176B45] font-bold">•</span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Practical Steps & Precautions */}
          <div className="bg-[#E5EFE5]/60 p-4 rounded-2xl border border-[#176B45]/15">
            <h3 className="font-bold text-[#102F24] mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#176B45]" aria-hidden="true" />
              {t(language, 'evidenceModal.secPrecautions')}
            </h3>
            <ul className="space-y-2">
              {precautionsList.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[#202D27] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Source Verification Metadata */}
          <div className="border-t border-[#102F24]/10 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#718078]">
            <div className="flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#718078]" aria-hidden="true" />
              <span>
                {t(language, 'evidenceModal.source')} <strong className="text-[#202D27]">{record.sourceOrg}</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#718078]" aria-hidden="true" />
              <span>
                {t(language, 'evidenceModal.verifiedDate')} <strong className="text-[#202D27]">{record.lastVerifiedDate}</strong>
              </span>
            </div>
            {record.sourceUrl && (
              <a
                href={record.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[#176B45] hover:underline font-semibold"
              >
                <span>{t(language, 'evidenceModal.viewAdvisory')}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* KVK Helpline Referral Notice */}
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <PhoneCall className="w-5 h-5 text-amber-800 shrink-0" aria-hidden="true" />
              <div>
                <span className="font-bold text-amber-950 block text-xs">
                  {t(language, 'evidenceModal.helplineTitle')}
                </span>
                <span className="text-amber-900 text-xs">
                  {t(language, 'evidenceModal.helplineDesc')}
                </span>
              </div>
            </div>
            <a
              href="tel:18001801551"
              className="px-3 py-1.5 bg-amber-800 hover:bg-amber-900 text-white rounded-xl font-bold text-xs shrink-0"
            >
              {t(language, 'evidenceModal.callBtn')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
