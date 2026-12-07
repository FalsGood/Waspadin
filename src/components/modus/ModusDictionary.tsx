import React, { useState, useMemo } from "react";
import {
  MODUS_ITEMS,
  MODUS_CATEGORIES,
  ModusItem,
  ModusCategory,
} from "@/data/modusDictionary";
import { ModusCard } from "@/components/modus/ModusCard";
import { ModusDetailModal } from "@/components/modus/ModusDetailModal";
import { BookOpen, Search, Filter, RotateCcw } from "lucide-react";

export const ModusDictionary: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeItem, setActiveItem] = useState<ModusItem | null>(null);

  // Filter dinamis berdasarkan kategori & pencarian kata kunci
  const filteredItems = useMemo(() => {
    return MODUS_ITEMS.filter((item) => {
      const matchCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchCategory;

      const matchQuery =
        item.title.toLowerCase().includes(query) ||
        item.shortSummary.toLowerCase().includes(query) ||
        item.targetVictim.toLowerCase().includes(query) ||
        item.anatomy.some(
          (a) =>
            a.phaseName.toLowerCase().includes(query) ||
            a.action.toLowerCase().includes(query)
        );

      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Pengantar Kamus Modus: terbuka di atas kanvas */}
      <section className="border-b border-[#E2DFD2] pb-5">
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E4A4B] tracking-tight">
            Kamus Modus Penipuan Terkini
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Kenali trik yang sering dipakai pelaku kejahatan. Setiap modus di bawah ini diuraikan ke dalam alur langkah berurutan agar kamu paham di mana jebakan mulai dipasang.
          </p>
        </div>
      </section>

      {/* Bar Pencarian & Filter langsung tanpa kotak besar */}
      <div className="space-y-3">
        {/* Input Pencarian */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kata kunci modus (misal: travel, telegram, ijazah, beasiswa, ktp)..."
            className="w-full pl-10 pr-16 py-2.5 rounded-lg border border-[#D4D0C3] bg-white text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E4A4B] focus:outline-none transition-colors"
            aria-label="Cari pola modus penipuan"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
            >
              Hapus
            </button>
          )}
        </div>

        {/* Filter Kategori */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {MODUS_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all active:scale-[0.98] cursor-pointer ${
                  isActive
                    ? "bg-[#0E4A4B] text-white"
                    : "bg-white text-[#475569] border border-[#D4D0C3] hover:border-[#0E4A4B]"
                }`}
                aria-pressed={isActive}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Kartu Modus: 1 Kolom di HP, 2 Kolom di Komputer */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-panel-enter">
          {filteredItems.map((item) => (
            <ModusCard
              key={item.id}
              item={item}
              onSelect={(it) => setActiveItem(it)}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-xl p-8 border border-dashed border-[#D4D0C3] bg-white/50 text-center space-y-3">
          <div className="w-11 h-11 rounded-full bg-white border border-[#D4D0C3] text-[#64748B] flex items-center justify-center mx-auto">
            <Search className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-bold text-base text-[#0F172A]">
            Pola modus tidak ditemukan
          </h3>
          <p className="text-xs text-[#64748B] max-w-sm mx-auto">
            Tidak ada modus yang cocok dengan kata kunci &quot;{searchQuery}&quot;. Coba gunakan kata kunci umum lain atau reset filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="px-4 py-2 rounded-lg border border-[#D4D0C3] bg-white text-xs font-semibold text-[#0E4A4B] hover:bg-[#FAF9F5] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Pencarian</span>
          </button>
        </div>
      )}

      {/* Modal Detail Anatomi Lengkap */}
      <ModusDetailModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
      />
    </div>
  );
};
