import React, { useState } from "react";
import { BookOpen, Layers, Filter } from "lucide-react";

export const ModusDictionarySkeletonView: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "Semua Modus" },
    { id: "loker", label: "Loker Bodong" },
    { id: "interview", label: "Wawancara Janggal" },
    { id: "dana", label: "Bantuan / Beasiswa Palsu" },
    { id: "data", label: "Jebakan Data Pribadi" },
  ];

  return (
    <div className="space-y-6">
      {/* Pengantar Kamus Modus */}
      <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E2DFD2] shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F3F3] text-[#0E4A4B] text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Katalog Pola Penipuan</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E4A4B] tracking-tight">
            Kamus Pola Modus Penipuan Terkini
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Pelajari anatomi trik yang biasa dipakai pelaku: mulai dari umpan pesan manis, desakan waktu, hingga cara mereka menguras uang dan identitas korban.
          </p>
        </div>
      </section>

      {/* Filter Kategori Modus */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
              activeCategory === cat.id
                ? "bg-[#0E4A4B] text-white shadow-sm"
                : "bg-white text-[#475569] border border-[#CBD5E1] hover:bg-[#F8FAFC]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Preview Kartu Modus */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-[#E2DFD2] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#C2410C] bg-[#FFF7ED] px-2.5 py-0.5 rounded-full border border-[#FDBA74]">
              Loker Bodong
            </span>
            <span className="text-xs text-[#64748B]">Tahap 4</span>
          </div>
          <h2 className="text-lg font-bold text-[#0F172A]">
            Panggilan Tes Luar Kota & Wajib Beli Tiket Travel Rekanan
          </h2>
          <p className="text-xs text-[#475569] leading-relaxed">
            Korban diumumkan lolos seleksi berkas perusahaan BUMN / multinasional, lalu diwajibkan membeli tiket lewat agen travel tertentu dengan janji diganti (reimburse) saat tiba di lokasi.
          </p>
          <div className="pt-2 border-t border-[#F1EFE9] flex items-center justify-between text-xs text-[#0E4A4B] font-semibold">
            <span>Anatomi: 4 Langkah Modus</span>
            <span className="text-[#64748B]">Segera Diluncurkan</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E2DFD2] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#B45309] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full border border-[#FDE68A]">
              Bantuan Palsu
            </span>
            <span className="text-xs text-[#64748B]">Tahap 4</span>
          </div>
          <h2 className="text-lg font-bold text-[#0F172A]">
            Tautan Kuota Kemendikbud & Beasiswa Non-Pemerintah Palsu
          </h2>
          <p className="text-xs text-[#475569] leading-relaxed">
            Menyebarkan tautan berkedok pencairan bantuan biaya hidup atau subsidi pulsa. Korban diminta memasukkan data akun bank atau kode verifikasi SMS.
          </p>
          <div className="pt-2 border-t border-[#F1EFE9] flex items-center justify-between text-xs text-[#0E4A4B] font-semibold">
            <span>Anatomi: 3 Langkah Modus</span>
            <span className="text-[#64748B]">Segera Diluncurkan</span>
          </div>
        </div>
      </div>
    </div>
  );
};
