import React, { useState, useEffect } from "react";
import { VERIFICATION_CHECKLIST, ChecklistItem } from "@/data/checklist";
import { CheckSquare, Square, Info } from "lucide-react";

interface VerificationChecklistProps {
  category: "loker" | "bantuan";
}

export const VerificationChecklist: React.FC<VerificationChecklistProps> = ({
  category,
}) => {
  const items = VERIFICATION_CHECKLIST.filter((i) => i.category === category);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  // Reset checklist jika kategori berubah
  useEffect(() => {
    setCheckedIds([]);
  }, [category]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPercent =
    items.length > 0 ? Math.round((checkedIds.length / items.length) * 100) : 0;

  return (
    <div className="bg-white rounded-xl p-5 border border-[#DEDAD0] space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#0F172A] flex flex-wrap items-center gap-1.5">
            <span>Safe Verification Checklist</span>
            <span className="text-xs font-medium text-[#64748B]">
              ({category === "loker" ? "Loker" : "Bantuan"})
            </span>
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Centang langkah yang sudah kamu periksa secara mandiri.
          </p>
        </div>
        <span className="text-xs font-extrabold text-[#0E4A4B] tabular-nums">
          {checkedIds.length}/{items.length}
        </span>
      </div>

      {/* Progress Bar Penanda Progres */}
      <div
        className="w-full bg-[#ECE9DF] h-1.5 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="bg-[#0E4A4B] h-full transition-all duration-500 ease-out rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Daftar Item Centang: pemisah garis tipis, tanpa kotak bertumpuk */}
      <ul className="divide-y divide-[#ECE9DF]">
        {items.map((item) => {
          const isChecked = checkedIds.includes(item.id);

          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className="w-full py-3 px-1.5 text-left transition-all duration-150 flex items-start gap-3 cursor-pointer hover:bg-[#FAF9F5]/80 active:scale-[0.99] rounded-md"
                aria-pressed={isChecked}
              >
                <div
                  className={`mt-0.5 flex-shrink-0 transition-transform duration-150 ${
                    isChecked ? "scale-110 text-[#15803D]" : "text-[#94A3B8]"
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Square className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <div className="space-y-0.5">
                  <span
                    className={`text-xs sm:text-sm font-semibold block transition-colors ${
                      isChecked ? "line-through text-[#15803D]" : "text-[#0F172A]"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="text-xs text-[#64748B] block leading-relaxed">
                    {item.tip}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
