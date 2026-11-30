import React from 'react';
import { AlertTriangle, HelpCircle, ShieldCheck } from 'lucide-react';

interface FormattedMessageProps {
  text: string;
  isFarmer: boolean;
}

/**
 * Formats agricultural responses into scannable paragraphs, numbered steps,
 * precaution callouts, and clear follow-up question blocks without altering stored text.
 */
export const FormattedMessage: React.FC<FormattedMessageProps> = ({ text, isFarmer }) => {
  if (isFarmer || !text) {
    return <p className="whitespace-pre-wrap leading-relaxed text-[14px] sm:text-[15px]">{text}</p>;
  }

  // Extract explicit numbered items ("1. ...", "2. ...") or sentences cleanly
  const segments = text
    .split(/(?=(?:\b\d+\.\s+|\bRecommended step:|Precaution:|Important:|Warning:|Note:|Source:))/i)
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length <= 1) {
    // Check if there is a trailing question sentence to highlight for easy farmer scanning
    const qMatch = text.match(/^([\s\S]+?)\s+([^.?!]+\?)$/);
    if (qMatch && qMatch[1].length > 24) {
      return (
        <div className="space-y-2 text-[14px] sm:text-[15px] leading-relaxed text-[#25332D]">
          <p>{qMatch[1]}</p>
          <div className="p-2.5 rounded-xl bg-[#E8F1E8]/80 border border-[#176B45]/20 text-[#123C2D] font-medium flex items-start gap-2 text-[13px] sm:text-[14px]">
            <HelpCircle className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" />
            <span>{qMatch[2]}</span>
          </div>
        </div>
      );
    }
    return <p className="whitespace-pre-wrap leading-relaxed text-[14px] sm:text-[15px] text-[#25332D]">{text}</p>;
  }

  return (
    <div className="space-y-2 text-[14px] sm:text-[15px] leading-relaxed text-[#25332D]">
      {segments.map((seg, idx) => {
        if (/^(?:precaution|important|warning):/i.test(seg)) {
          return (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-[13px] flex items-start gap-2"
            >
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>{seg}</span>
            </div>
          );
        }
        if (/^source:/i.test(seg)) {
          return (
            <div
              key={idx}
              className="text-[12px] text-[#176B45] font-semibold flex items-center gap-1.5 pt-0.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{seg}</span>
            </div>
          );
        }
        if (/^\d+\.\s+/.test(seg) || /^recommended step:/i.test(seg)) {
          return (
            <div
              key={idx}
              className="pl-2.5 border-l-2 border-[#38A169]/60 text-[13.5px] sm:text-[14.5px] text-[#25332D]"
            >
              {seg}
            </div>
          );
        }
        if (seg.endsWith('?') && idx === segments.length - 1) {
          return (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-[#E8F1E8]/80 border border-[#176B45]/20 text-[#123C2D] font-medium flex items-start gap-2 text-[13.5px]"
            >
              <HelpCircle className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" />
              <span>{seg}</span>
            </div>
          );
        }
        return <p key={idx}>{seg}</p>;
      })}
    </div>
  );
};
