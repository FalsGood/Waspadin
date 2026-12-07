import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { ModusItem } from "@/data/modusDictionary";
import { X, ArrowRight, ShieldCheck, AlertCircle, Eye, CheckCircle2 } from "lucide-react";

interface ModusDetailModalProps {
  item: ModusItem | null;
  onClose: () => void;
}

export const ModusDetailModal: React.FC<ModusDetailModalProps> = ({
  item,
  onClose,
}) => {
  // Tutup dengan tombol Escape di keyboard (R-32 accessibility)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (item) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [item, onClose]);

  if (!item || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-modus-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-white rounded-xl p-6 sm:p-8 border border-[#DEDAD0] shadow-xl space-y-6 max-h-[90vh] overflow-y-auto animate-modal-pop">
        {/* Tombol Tutup */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F1EA] transition-colors cursor-pointer"
          aria-label="Tutup detail modus"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Header Modus */}
        <div className="space-y-2 pr-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[#0E4A4B]">
              {item.categoryLabel}
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="text-[#64748B]">
              Target umum: <strong>{item.targetVictim}</strong>
            </span>
          </div>
          <h2
            id="modal-modus-title"
            className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight leading-snug"
          >
            {item.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {item.shortSummary}
          </p>
        </div>

        {/* Anatomi Modus Digambar sebagai Langkah Berurutan tanpa kotak bertumpuk */}
        <div className="space-y-3 pt-3 border-t border-[#ECE9DF]">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#0E4A4B]" aria-hidden="true" />
            <h3 className="text-sm font-bold text-[#0F172A]">
              Anatomi Pola Kejahatan (Alur Berurutan)
            </h3>
          </div>

          <div className="divide-y divide-[#ECE9DF]">
            {item.anatomy.map((step) => (
              <div
                key={step.stepNumber}
                className="py-3.5 flex flex-col sm:flex-row sm:items-start gap-3.5"
              >
                {/* Nomor Langkah */}
                <div className="w-7 h-7 rounded-md bg-[#0E4A4B] text-white flex items-center justify-center font-extrabold text-xs flex-shrink-0 mt-0.5">
                  {step.stepNumber}
                </div>

                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      {step.phaseName}
                    </h4>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed">
                    {step.action}
                  </p>

                  <div className="border-l-2 border-[#C2410C] pl-2.5 text-[11px] text-[#9A3412] flex items-start gap-1.5 mt-1">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span><strong>Tanda Bahaya:</strong> {step.redFlagNotice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cara Mengenali & Menghindari */}
        <div className="space-y-2 pt-3 border-t border-[#ECE9DF]">
          <h3 className="text-xs font-bold text-[#334155]">
            Cara Mudah Mengenali Modus Ini:
          </h3>
          <ul className="space-y-1.5 text-xs text-[#334155]">
            {item.howToSpot.map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Rekomendasi Solusi Aman */}
        <div className="border-l-4 border-[#0E4A4B] pl-4 py-1 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0E4A4B]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Alternatif &amp; Saluran Verifikasi Resmi:</span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            {item.safeAlternative}
          </p>
        </div>

        {/* Tombol Tutup Bawah */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#0E4A4B] text-white text-xs font-bold hover:bg-[#0A3738] transition-all active:scale-[0.98] cursor-pointer"
          >
            Tutup Jendela Ini
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
