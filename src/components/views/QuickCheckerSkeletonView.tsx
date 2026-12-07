import React from "react";
import { ShieldAlert, Search, CheckCircle2, ArrowRight } from "lucide-react";

interface QuickCheckerSkeletonViewProps {
  onGoToEmergency: () => void;
}

export const QuickCheckerSkeletonView: React.FC<QuickCheckerSkeletonViewProps> = ({
  onGoToEmergency,
}) => {
  return (
    <div className="space-y-6">
      {/* Hero pengantar Cek Cepat */}
      <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E2DFD2] shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F3F3] text-[#0E4A4B] text-xs font-semibold mb-3">
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pemeriksa Cepat Mandiri</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E4A4B] tracking-tight leading-tight">
            Periksa pesan rekrutmen atau tawaran bantuan dana dalam hitungan detik
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Tempel teks pengumuman yang kamu terima. Sistem kami mendeteksi indikator pemerasan biaya, desakan waktu, serta tautan berbahaya tanpa pernah mengakses atau membuka tautan tersebut.
          </p>
        </div>
      </section>

      {/* Kerangka Cek Cepat: Responsif HP 1 kolom, Komputer 2 kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Input & Preset */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-6 border border-[#E2DFD2] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#F1EFE9] pb-3">
            <span className="text-sm font-bold text-[#0F172A]">
              1. Pilih Kategori & Tempel Pesan
            </span>
            <span className="text-xs bg-[#FEF3C7] text-[#B45309] font-medium px-2.5 py-0.5 rounded-full">
              Tahap 2 Segera Aktif
            </span>
          </div>

          {/* Preset Chips */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#475569]">
              Coba contoh kasus uji coba:
            </label>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#F1EFE9] text-[#334155] border border-[#E2DFD2]">
                Loker mencurigakan (minta uang travel)
              </span>
              <span className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#F1EFE9] text-[#334155] border border-[#E2DFD2]">
                Bantuan dana palsu (minta OTP)
              </span>
              <span className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#F1EFE9] text-[#334155] border border-[#E2DFD2]">
                Contoh pengumuman aman
              </span>
            </div>
          </div>

          {/* Kolom Input Textarea Placeholder */}
          <div className="space-y-1.5">
            <label htmlFor="job-text-input" className="text-xs font-semibold text-[#475569]">
              Teks lowongan, pesan WhatsApp, atau pengumuman:
            </label>
            <textarea
              id="job-text-input"
              rows={6}
              disabled
              placeholder="Tempel teks di sini... (Fitur deteksi otomatis, analisis tautan aman, dan penyorot frasa red-flag akan diaktifkan penuh di Tahap 2)"
              className="w-full p-3.5 rounded-xl border border-[#CBD5E1] bg-[#FAF9F5] text-sm text-[#475569] placeholder:text-[#94A3B8] resize-none focus:outline-none"
            />
          </div>

          {/* Tombol aksi utama */}
          <button
            type="button"
            disabled
            className="w-full py-3.5 px-4 rounded-xl bg-[#0E4A4B] text-white font-bold text-sm flex items-center justify-center gap-2 opacity-80 cursor-not-allowed"
          >
            <span>Mulai Analisis Risiko</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <p className="text-xs text-[#64748B] text-center">
            Pemeriksaan dijalankan secara lokal di perambanmu. Privasi pesan tetap terjaga.
          </p>
        </div>

        {/* Kolom Kanan: Hasil & Verifikasi */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E2DFD2] shadow-sm space-y-4">
            <div className="border-b border-[#F1EFE9] pb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-[#0F172A]">
                2. Hasil Analisis Risiko
              </span>
              <span className="text-xs text-[#64748B]">Preview Tampilan</span>
            </div>

            {/* Kotak status risiko */}
            <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E2DFD2] flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#E6F3F3] text-[#0E4A4B]">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-[#0E4A4B]">
                  Siap Melakukan Pengecekan
                </h2>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Hasil analisis akan memunculkan tingkat risiko: <strong>Tidak ditemukan tanda bahaya</strong>, <strong>Hati-hati</strong>, atau <strong>Berbahaya</strong> disertai alasan spesifik.
                </p>
              </div>
            </div>

            {/* Banner peringatan tautan */}
            <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-xs text-[#92400E] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span>Tautan tidak dibuka, hanya dianalisis polanya demi keamanan perangkatmu.</span>
            </div>

            {/* Checklist verifikasi mandiri */}
            <div className="space-y-2 pt-2 border-t border-[#F1EFE9]">
              <span className="text-xs font-bold text-[#334155] block">
                Safe Verification Checklist:
              </span>
              <ul className="space-y-1.5 text-xs text-[#475569]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0E4A4B]" aria-hidden="true" />
                  <span>Cek email pengirim apakah menggunakan domain resmi instansi</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0E4A4B]" aria-hidden="true" />
                  <span>Pastikan tidak ada biaya tiket, akomodasi, atau tes awal</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick link ke bantuan darurat */}
          <div className="bg-[#FFF7ED] rounded-2xl p-4 border border-[#FDBA74] flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#9A3412]">
                Merasa sudah terlanjur mengirim uang atau data pribadi?
              </p>
              <p className="text-[11px] text-[#C2410C]">
                Jangan panik, ada langkah penanganan cepat yang bisa dilakukan sekarang.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToEmergency}
              className="px-3 py-2 rounded-xl bg-[#C2410C] text-white text-xs font-bold whitespace-nowrap hover:bg-[#9A3412] transition-colors"
            >
              Buka Panduan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
