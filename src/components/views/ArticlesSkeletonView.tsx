import React, { useState } from "react";
import { FileText, ExternalLink } from "lucide-react";

export const ArticlesSkeletonView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"penipuan" | "loker">("penipuan");

  return (
    <div className="space-y-6">
      {/* Pengantar Artikel */}
      <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E2DFD2] shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F3F3] text-[#0E4A4B] text-xs font-semibold mb-3">
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edukasi Terkurasi</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E4A4B] tracking-tight">
            Artikel & Panduan Perlindungan Mandiri
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Kumpulan panduan singkat dan ringkasan dari instansi resmi (Kemnaker, Kemkominfo, OJK) untuk membantu kamu mengenali ciri pekerjaan aman dan tawaran dana tepercaya.
          </p>
        </div>
      </section>

      {/* Tab Navigasi Kategori Artikel: Penipuan vs Loker */}
      <div className="flex border-b border-[#CBD5E1]">
        <button
          type="button"
          onClick={() => setActiveTab("penipuan")}
          className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors ${
            activeTab === "penipuan"
              ? "border-[#0E4A4B] text-[#0E4A4B]"
              : "border-transparent text-[#64748B] hover:text-[#0F172A]"
          }`}
        >
          Seputar Penipuan
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("loker")}
          className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors ${
            activeTab === "loker"
              ? "border-[#0E4A4B] text-[#0E4A4B]"
              : "border-transparent text-[#64748B] hover:text-[#0F172A]"
          }`}
        >
          Tips Lowongan Kerja Aman
        </button>
      </div>

      {/* Grid Artikel: 1 kolom di HP, 3 kolom di Komputer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="bg-white rounded-2xl p-5 border border-[#E2DFD2] shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#15803D] font-bold">
              <span>Sumber: Kemkominfo RI</span>
              <span className="text-[#94A3B8]">Tahap 5</span>
            </div>
            <h2 className="font-bold text-base text-[#0F172A] leading-snug">
              5 Pola Rekrutmen Palsu yang Paling Sering Dilaporkan Pelajar
            </h2>
            <p className="text-xs text-[#475569] leading-relaxed">
              Pelajari ciri khas pesan rekrutmen abal-abal yang memanfaatkan nama besar perusahaan teknologi dan instansi pemerintah.
            </p>
          </div>
          <div className="pt-3 border-t border-[#F1EFE9] flex items-center justify-between text-xs text-[#0E4A4B] font-semibold">
            <span>Baca Ringkasan</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
        </article>

        <article className="bg-white rounded-2xl p-5 border border-[#E2DFD2] shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#15803D] font-bold">
              <span>Sumber: Kemnaker RI</span>
              <span className="text-[#94A3B8]">Tahap 5</span>
            </div>
            <h2 className="font-bold text-base text-[#0F172A] leading-snug">
              Aturan Baku Rekrutmen Resmi: Tidak Pernah Memungut Biaya
            </h2>
            <p className="text-xs text-[#475569] leading-relaxed">
              Ketahui hak pencari kerja dan pasal perlindungan tenaga kerja yang melarang pungutan liar dalam proses seleksi karyawan.
            </p>
          </div>
          <div className="pt-3 border-t border-[#F1EFE9] flex items-center justify-between text-xs text-[#0E4A4B] font-semibold">
            <span>Baca Ringkasan</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
        </article>

        <article className="bg-white rounded-2xl p-5 border border-[#E2DFD2] shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#15803D] font-bold">
              <span>Sumber: OJK & Satgas Waspada</span>
              <span className="text-[#94A3B8]">Tahap 5</span>
            </div>
            <h2 className="font-bold text-base text-[#0F172A] leading-snug">
              Waspada Modus Tugas Berbayar (Freelance Bodong Telegram)
            </h2>
            <p className="text-xs text-[#475569] leading-relaxed">
              Membongkar alur tugas menonton video atau memberi ulasan produk yang berujung pada setoran deposit tak berujung.
            </p>
          </div>
          <div className="pt-3 border-t border-[#F1EFE9] flex items-center justify-between text-xs text-[#0E4A4B] font-semibold">
            <span>Baca Ringkasan</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
        </article>
      </div>
    </div>
  );
};
