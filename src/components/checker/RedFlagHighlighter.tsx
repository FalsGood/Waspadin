import React, { useState } from "react";
import { TextSpan } from "@/utils/checkerEngine";
import { AlertCircle, AlertTriangle, Info } from "lucide-react";

interface RedFlagHighlighterProps {
  rawText: string;
  spans: TextSpan[];
}

export const RedFlagHighlighter: React.FC<RedFlagHighlighterProps> = ({
  rawText,
  spans,
}) => {
  const [activeSpanIndex, setActiveSpanIndex] = useState<number | null>(null);

  if (!rawText) {
    return null;
  }

  if (spans.length === 0) {
    return (
      <div className="p-4 rounded-lg bg-[#FAF9F5]/60 border border-[#D4D0C3] text-sm text-[#0F172A] leading-loose whitespace-pre-wrap font-sans max-h-72 overflow-y-auto animate-panel-enter">
        {rawText}
      </div>
    );
  }

  // Rekonstruksi segmen teks dengan pemisahan span
  const segments: React.ReactNode[] = [];
  let lastIndex = 0;

  spans.forEach((span, idx) => {
    // Teks normal sebelum span mencurigakan
    if (span.start > lastIndex) {
      segments.push(
        <span key={`text-${lastIndex}`}>
          {rawText.substring(lastIndex, span.start)}
        </span>
      );
    }

    const isDanger = span.rule.severity === "danger";
    const isActive = activeSpanIndex === idx;

    // Styling sorotan stabilo khas Waspadin (warna + pola garis berbeda)
    const highlightClass = isDanger
      ? "stabilo-mark-danger text-[#991B1B] border-b-2 border-[#D93A1F] font-semibold"
      : "stabilo-mark-warning text-[#0F172A] border-b-2 border-dashed border-[#B45309] font-semibold";

    segments.push(
      <span key={`span-${idx}`} className="relative inline-block group">
        <button
          type="button"
          onClick={() => setActiveSpanIndex(isActive ? null : idx)}
          onMouseEnter={() => setActiveSpanIndex(idx)}
          onMouseLeave={() => setActiveSpanIndex(null)}
          style={{ animationDelay: `${Math.min(idx * 80, 400)}ms` }}
          className={`px-1 py-0.5 rounded-xs transition-all cursor-pointer inline-flex items-center gap-1 ${highlightClass} ${
            isActive ? "ring-2 ring-offset-1 ring-[#0E4A4B]" : ""
          }`}
          aria-label={`Sorotan risiko: ${span.rule.title}`}
        >
          {isDanger ? (
            <AlertCircle className="w-3.5 h-3.5 inline text-[#D93A1F] flex-shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-3.5 h-3.5 inline text-[#B45309] flex-shrink-0" aria-hidden="true" />
          )}
          <span>{span.text}</span>
        </button>

        {/* Popover penjelasan saat hover di komputer */}
        {isActive && (
          <div className="hidden md:block absolute left-0 bottom-full mb-2 w-72 p-3 bg-white border border-[#D4D0C3] border-l-4 border-l-[#0E4A4B] rounded-lg shadow-lg z-30 text-left pointer-events-none animate-panel-enter">
            <div className="flex items-center gap-1.5 text-xs font-bold mb-1 text-[#0F172A]">
              {isDanger ? (
                <span className="text-[#B91C1C]">Bahaya: {span.rule.title}</span>
              ) : (
                <span className="text-[#B45309]">Perhatian: {span.rule.title}</span>
              )}
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {span.rule.reason}
            </p>
          </div>
        )}
      </span>
    );

    lastIndex = span.end;
  });

  // Teks sisa setelah span terakhir
  if (lastIndex < rawText.length) {
    segments.push(
      <span key={`text-end`}>{rawText.substring(lastIndex)}</span>
    );
  }

  const activeSpan = activeSpanIndex !== null ? spans[activeSpanIndex] : null;

  return (
    <div className="space-y-3 animate-panel-enter">
      {/* Container teks berpenyorot stabilo */}
      <div className="p-4 rounded-lg bg-[#FAF9F5]/60 border border-[#D4D0C3] text-sm text-[#0F172A] leading-loose whitespace-pre-wrap font-sans max-h-72 overflow-y-auto">
        {segments}
      </div>

      {/* Penjelasan aktif (berguna di HP atau saat frasa diklik) tanpa kotak bertumpuk */}
      {activeSpan && (
        <div
          className={`pl-3.5 pr-3 py-2.5 border-l-4 bg-[#FAF9F5] rounded-r-lg animate-panel-enter flex items-start gap-2.5 ${
            activeSpan.rule.severity === "danger"
              ? "border-[#D93A1F]"
              : "border-[#B45309]"
          }`}
        >
          <Info
            className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
              activeSpan.rule.severity === "danger"
                ? "text-[#D93A1F]"
                : "text-[#B45309]"
            }`}
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-[#0F172A]">
              {activeSpan.rule.title}
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              {activeSpan.rule.reason}
            </p>
            <p className="text-[11px] font-semibold text-[#0E4A4B] pt-0.5">
              Saran: {activeSpan.rule.recommendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
