import React, { useState, useMemo } from "react";
import { ARTICLES_DATA, ArticleCategory } from "@/data/articles";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { useAuth } from "@/context/AuthContext";
import { FileText, ShieldAlert, Briefcase, LogIn, Layers } from "lucide-react";

interface CuratedArticlesProps {
  onGoToAuth?: () => void;
}

type FilterTab = "semua" | ArticleCategory;

export const CuratedArticles: React.FC<CuratedArticlesProps> = ({
  onGoToAuth,
}) => {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<FilterTab>("semua");

  const displayedArticles = useMemo(() => {
    if (activeTab === "semua") {
      return ARTICLES_DATA;
    }
    return ARTICLES_DATA.filter((a) => a.kategori === activeTab);
  }, [activeTab]);

  const penipuanCount = useMemo(
    () => ARTICLES_DATA.filter((a) => a.kategori === "Penipuan").length,
    []
  );
  const lokerCount = useMemo(
    () => ARTICLES_DATA.filter((a) => a.kategori === "Lowongan Kerja").length,
    []
  );

  return (
    <div className="space-y-6">
      {/* Pengantar Halaman Artikel: terbuka di atas kanvas */}
      <section className="border-b border-[#E2DFD2] pb-5">
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E4A4B] tracking-tight">
            Artikel &amp; Panduan Perlindungan
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Kumpulan ringkasan artikel dari instansi pemerintah dan media nasional mengenai modus penipuan digital serta lowongan kerja palsu. Klik tautan pada kartu untuk membaca langsung di situs sumbernya.
          </p>
        </div>
      </section>

      {/* Tab Filter Kategori Artikel */}
      <div
        className="flex flex-wrap border-b border-[#D4D0C3]"
        role="tablist"
        aria-label="Filter kategori artikel"
      >
        <button
          type="button"
          onClick={() => setActiveTab("semua")}
          className={`py-2.5 px-4 sm:px-5 text-xs sm:text-sm font-bold border-b-2 -mb-[1px] flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "semua"
              ? "border-[#0E4A4B] text-[#0E4A4B]"
              : "border-transparent text-[#64748B] hover:text-[#0F172A]"
          }`}
          aria-selected={activeTab === "semua"}
          role="tab"
        >
          <Layers className="w-4 h-4 text-inherit" aria-hidden="true" />
          <span>Semua ({ARTICLES_DATA.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Penipuan")}
          className={`py-2.5 px-4 sm:px-5 text-xs sm:text-sm font-bold border-b-2 -mb-[1px] flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "Penipuan"
              ? "border-[#0E4A4B] text-[#0E4A4B]"
              : "border-transparent text-[#64748B] hover:text-[#0F172A]"
          }`}
          aria-selected={activeTab === "Penipuan"}
          role="tab"
        >
          <ShieldAlert className="w-4 h-4 text-inherit" aria-hidden="true" />
          <span>Penipuan ({penipuanCount})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Lowongan Kerja")}
          className={`py-2.5 px-4 sm:px-5 text-xs sm:text-sm font-bold border-b-2 -mb-[1px] flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "Lowongan Kerja"
              ? "border-[#0E4A4B] text-[#0E4A4B]"
              : "border-transparent text-[#64748B] hover:text-[#0F172A]"
          }`}
          aria-selected={activeTab === "Lowongan Kerja"}
          role="tab"
        >
          <Briefcase className="w-4 h-4 text-inherit" aria-hidden="true" />
          <span>Lowongan Kerja ({lokerCount})</span>
        </button>
      </div>

      {/* Grid Artikel: 1 Kolom di HP, 3 Kolom di Komputer */}
      <div key={activeTab} className="grid grid-cols-1 md:grid-cols-3 gap-5 animate-panel-enter">
        {displayedArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      {/* Ajakan login lembut - hanya untuk tamu, bukan pop-up */}
      {!isAuthenticated && onGoToAuth && (
        <section
          className="mt-8 border-t border-[#E2DFD2] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          aria-label="Ajakan masuk atau daftar"
        >
          <p className="text-sm text-[#475569] leading-relaxed">
            Mau memeriksa pesan atau tawaran yang kamu terima?{" "}
            <span className="font-semibold text-[#0F172A]">
              Masuk atau daftar di Waspadin
            </span>{" "}
            untuk mulai menggunakan Cek Cepat dan Kamus Modus.
          </p>
          <button
            type="button"
            onClick={onGoToAuth}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0E4A4B] text-white text-xs sm:text-sm font-bold hover:bg-[#0A3738] transition-all active:scale-[0.98] cursor-pointer flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4A4B]"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Masuk / Daftar</span>
          </button>
        </section>
      )}
    </div>
  );
};
