import React from "react";
import { UserCheck, ShieldCheck, Trash2, LogIn } from "lucide-react";

export const HistorySkeletonView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Pengantar Mode Tamu & Riwayat */}
      <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E2DFD2] shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F3F3] text-[#0E4A4B] text-xs font-semibold mb-3">
            <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mode Tamu & Riwayat Analisis</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E4A4B] tracking-tight">
            Akun & Riwayat Pengecekan
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Kamu dapat menggunakan seluruh fitur utama Waspadin tanpa perlu membuat akun. Jika ingin menyimpan ringkasan hasil pengecekan di beberapa perangkat, kamu dapat masuk dengan akun Google.
          </p>
        </div>
      </section>

      {/* Kotak Privasi Penting */}
      <section className="bg-[#E6F3F3] rounded-2xl p-4 sm:p-5 border border-[#99D5D6] space-y-2">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0E4A4B]">
          <ShieldCheck className="w-4 h-4 text-[#0E4A4B]" aria-hidden="true" />
          <span>Komitmen Privasi Waspadin</span>
        </div>
        <p className="text-xs sm:text-sm text-[#0A3738] leading-relaxed">
          Riwayat hanya menyimpan <strong>ringkasan analisis</strong> (kategori, status tingkat risiko, dan poin temuan red-flag). <strong>Teks asli pesan atau data kontak TIDAK disimpan</strong> di server kami. Kamu juga dapat menghapus seluruh riwayat kapan saja dengan satu klik.
        </p>
      </section>

      {/* Kartu status riwayat kosong */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E2DFD2] shadow-sm text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#FAF9F5] border border-[#CBD5E1] text-[#64748B] flex items-center justify-center mx-auto">
          <ShieldCheck className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-base font-bold text-[#0F172A]">
            Belum ada riwayat pengecekan
          </h2>
          <p className="text-xs text-[#64748B] max-w-sm mx-auto">
            Hasil pemeriksaan cepat yang kamu lakukan nantinya akan tercatat di sini dalam bentuk kartu ringkas (di HP) atau tabel detail (di komputer).
          </p>
        </div>

        <div className="pt-4 border-t border-[#F1EFE9] flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            disabled
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#0E4A4B] text-white text-xs font-bold flex items-center justify-center gap-2 opacity-80 cursor-not-allowed"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Masuk dengan Google (Tahap 6)</span>
          </button>
          <button
            type="button"
            disabled
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-[#64748B] text-xs font-semibold flex items-center justify-center gap-2 opacity-80 cursor-not-allowed"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Hapus Riwayat</span>
          </button>
        </div>
      </div>
    </div>
  );
};
