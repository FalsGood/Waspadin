import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { HistoryEntry } from "@/types/history";
import { X, ShieldAlert, CheckCircle2, AlertTriangle, AlertCircle, Trash2, ShieldCheck } from "lucide-react";

interface HistoryDetailModalProps {
  entry: HistoryEntry | null;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export const HistoryDetailModal: React.FC<HistoryDetailModalProps> = ({
  entry,
  onClose,
  onDelete,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (entry) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [entry, onClose]);

  if (!entry || typeof document === "undefined") return null;

  const isDanger = entry.riskLevel === "danger";
  const isWarning = entry.riskLevel === "warning";

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-history-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-white rounded-xl p-6 sm:p-8 border border-[#DEDAD0] shadow-xl space-y-5 max-h-[90vh] overflow-y-auto animate-modal-pop">
        {/* Tombol Tutup */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F1EA] transition-colors cursor-pointer"
          aria-label="Tutup rincian riwayat"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Header Rincian Riwayat */}
        <div className="space-y-2 pr-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[#0E4A4B]">
              {entry.category === "loker" ? "Lowongan Kerja" : "Bantuan / Dana"}
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="text-[#64748B]">{entry.formattedDate}</span>
          </div>

          <h2
            id="modal-history-title"
            className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight leading-snug"
          >
            Ringkasan Analisis: {entry.riskTitle}
          </h2>
        </div>

        {/* Status Risiko: aksen garis kiri */}
        <div
          className={`p-3.5 rounded-r-lg border-l-4 flex items-center gap-3 ${
            isDanger
              ? "bg-[#FEF2F2] text-[#B91C1C] border-[#D93A1F]"
              : isWarning
              ? "bg-[#FFFBEB] text-[#92400E] border-[#EAB308]"
              : "bg-[#F0FDF4] text-[#15803D] border-[#15803D]"
          }`}
        >
          {isDanger ? (
            <ShieldAlert className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          ) : isWarning ? (
            <AlertTriangle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          )}
          <div className="text-xs sm:text-sm font-semibold">
            Tingkat Risiko: <strong>{entry.riskTitle}</strong> (Skor: {entry.score}/100)
          </div>
        </div>

        {/* Catatan Privasi Ketat */}
        <div className="border-l-4 border-[#0E4A4B] bg-[#FAF9F5] pl-3.5 pr-3 py-2.5 rounded-r-lg flex items-start gap-2.5 text-xs text-[#475569]">
          <ShieldCheck className="w-4 h-4 text-[#0E4A4B] flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Jaminan Privasi:</strong> Teks asli pesan lowongan sengaja tidak disimpan untuk melindungi kerahasiaan data pribadimu. Hanya poin indikator risiko yang tercatat.
          </span>
        </div>

        {/* Rincian Poin Temuan: tanpa kotak berlapis */}
        <div className="space-y-2 pt-3 border-t border-[#ECE9DF]">
          <h3 className="text-xs font-bold text-[#334155]">
            Poin Temuan Risiko ({entry.keyFindings.length})
          </h3>

          {entry.keyFindings.length > 0 ? (
            <ul className="divide-y divide-[#ECE9DF]">
              {entry.keyFindings.map((finding, idx) => (
                <li
                  key={idx}
                  className="py-2.5 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#0F172A] flex items-center gap-1.5">
                      {finding.severity === "danger" ? (
                        <AlertCircle className="w-3.5 h-3.5 text-[#D93A1F]" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                      )}
                      <span>{finding.title}</span>
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        finding.severity === "danger"
                          ? "text-[#D93A1F]"
                          : "text-[#B45309]"
                      }`}
                    >
                      {finding.severity === "danger" ? "Bahaya" : "Peringatan"}
                    </span>
                  </div>
                  <p className="text-[#475569] leading-relaxed">{finding.reason}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#15803D] pt-1">
              Pemeriksaan ini tidak menemukan indikator red-flag yang mencurigakan.
            </p>
          )}
        </div>

        {/* Tombol Aksi Bawah */}
        <div className="flex items-center justify-between pt-3 border-t border-[#ECE9DF]">
          <button
            type="button"
            onClick={() => {
              onDelete(entry.id);
              onClose();
            }}
            className="px-3.5 py-2 rounded-lg border border-[#FECACA] text-[#B91C1C] hover:bg-[#FEE2E2] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Hapus Catatan Ini</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#0E4A4B] text-white text-xs font-bold hover:bg-[#0A3738] transition-all active:scale-[0.98] cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
