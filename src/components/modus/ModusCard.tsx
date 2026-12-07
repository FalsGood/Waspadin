import React from "react";
import { ModusItem } from "@/data/modusDictionary";
import { ArrowRight, BookOpen } from "lucide-react";

interface ModusCardProps {
  item: ModusItem;
  onSelect: (item: ModusItem) => void;
}

export const ModusCard: React.FC<ModusCardProps> = ({ item, onSelect }) => {
  return (
    <article className="bg-white rounded-lg p-5 sm:p-6 border border-[#DEDAD0] flex flex-col justify-between space-y-4 interactive-lift hover:border-[#0E4A4B]/45 hover:shadow-md">
      <div className="space-y-3">
        {/* Kategori & Target tanpa kotak pastel */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#0E4A4B]">
            {item.categoryLabel}
          </span>
          <span className="text-[11px] text-[#64748B] truncate max-w-[160px]">
            {item.targetVictim}
          </span>
        </div>

        {/* Judul & Ringkasan */}
        <div className="space-y-1.5">
          <h3 className="font-extrabold text-base sm:text-lg text-[#0F172A] leading-snug">
            {item.title}
          </h3>
          <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
            {item.shortSummary}
          </p>
        </div>

        {/* Visualisasi Langkah Berurutan (alur garis atas, tanpa 4 kotak kecil bertumpuk) */}
        <div className="pt-2">
          <span className="text-[11px] font-bold text-[#475569] block mb-2">
            Alur Anatomi ({item.anatomy.length} Tahap):
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {item.anatomy.map((step) => (
              <div
                key={step.stepNumber}
                className="border-t-2 border-[#0E4A4B]/30 pt-1.5"
              >
                <span className="block text-[10px] font-bold text-[#0E4A4B] tabular-nums">
                  {String(step.stepNumber).padStart(2, "0")}
                </span>
                <span className="block text-[11px] font-semibold text-[#0F172A] truncate">
                  {step.phaseName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tombol Buka Anatomi Lengkap */}
      <div className="pt-3 border-t border-[#ECE9DF]">
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="w-full py-2 px-3 rounded-lg border border-[#0E4A4B] text-[#0E4A4B] hover:bg-[#0E4A4B] hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] cursor-pointer"
        >
          <span>Pelajari Anatomi Lengkap</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
