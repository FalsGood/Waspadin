import React, { useState } from "react";
import { LifeBuoy, ShieldCheck, Lock, PhoneCall, AlertTriangle } from "lucide-react";

export const EmergencyHelpSkeletonView: React.FC = () => {
  const [selectedIncident, setSelectedIncident] = useState<
    "data" | "link" | "money"
  >("money");

  return (
    <div className="space-y-6">
      {/* Header bantuan darurat dengan nada menenangkan */}
      <section className="bg-[#FFF7ED] rounded-2xl p-5 sm:p-7 border border-[#FDBA74] shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#C2410C] text-xs font-bold mb-3 border border-[#FDBA74]">
            <LifeBuoy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Panduan Tenang & Tanggap</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#9A3412] tracking-tight">
            Terlanjur merespons tawaran yang mencurigakan?
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#C2410C] leading-relaxed">
            Tarik napas dalam-dalam. Kejadian seperti ini menimpa banyak orang dan bukan salahmu. Mari kita amankan akun, hentikan kerugian, dan laporkan lewat kanal resmi sekarang juga.
          </p>
        </div>
      </section>

      {/* Pilihan: Apa yang sudah terjadi? */}
      <section className="space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
          Apa yang sudah terjadi?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setSelectedIncident("money")}
            className={`p-4 rounded-xl border text-left transition-all ${
              selectedIncident === "money"
                ? "bg-[#C2410C] text-white border-[#C2410C] shadow-sm"
                : "bg-white text-[#334155] border-[#E2DFD2] hover:bg-[#FAF9F5]"
            }`}
          >
            <div className="font-bold text-sm mb-1">Sudah Kirim Uang</div>
            <p
              className={`text-xs ${
                selectedIncident === "money" ? "text-[#FFEDD5]" : "text-[#64748B]"
              }`}
            >
              Transfer travel, biaya registrasi, atau jaminan pekerjaan
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedIncident("data")}
            className={`p-4 rounded-xl border text-left transition-all ${
              selectedIncident === "data"
                ? "bg-[#C2410C] text-white border-[#C2410C] shadow-sm"
                : "bg-white text-[#334155] border-[#E2DFD2] hover:bg-[#FAF9F5]"
            }`}
          >
            <div className="font-bold text-sm mb-1">Sudah Isi Data Pribadi</div>
            <p
              className={`text-xs ${
                selectedIncident === "data" ? "text-[#FFEDD5]" : "text-[#64748B]"
              }`}
            >
              Foto KTP, KK, nomor rekening, atau kode OTP
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedIncident("link")}
            className={`p-4 rounded-xl border text-left transition-all ${
              selectedIncident === "link"
                ? "bg-[#C2410C] text-white border-[#C2410C] shadow-sm"
                : "bg-white text-[#334155] border-[#E2DFD2] hover:bg-[#FAF9F5]"
            }`}
          >
            <div className="font-bold text-sm mb-1">Sudah Klik Tautan / File</div>
            <p
              className={`text-xs ${
                selectedIncident === "link" ? "text-[#FFEDD5]" : "text-[#64748B]"
              }`}
            >
              Membuka link acak atau mengunduh file APK undangan
            </p>
          </button>
        </div>
      </section>

      {/* Langkah Penanganan Berurutan */}
      <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E2DFD2] shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-[#F1EFE9] pb-3">
          <h2 className="text-lg font-bold text-[#0E4A4B]">
            Langkah Segera yang Harus Kamu Ambil:
          </h2>
          <span className="text-xs bg-[#E6F3F3] text-[#0E4A4B] font-semibold px-2.5 py-1 rounded-full">
            Fitur Lengkap di Tahap 3
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E2DFD2] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#E6F3F3] text-[#0E4A4B] flex items-center justify-center font-bold text-sm">
              1
            </div>
            <h3 className="font-bold text-sm text-[#0F172A]">Hentikan Komunikasi</h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              Jangan kirim dana tambahan apa pun dengan alasan verifikasi atau pencairan. Blokir kontak penipu setelah menyimpan tangkapan layar bukti.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E2DFD2] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center font-bold text-sm">
              2
            </div>
            <h3 className="font-bold text-sm text-[#0F172A]">Hubungi Bank / E-Wallet</h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              Segera telepon pusat bantuan bank tempat rekening tujuan berada untuk meminta pemblokiran rekening penampung penipuan tersebut.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E2DFD2] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] text-[#C2410C] flex items-center justify-center font-bold text-sm">
              3
            </div>
            <h3 className="font-bold text-sm text-[#0F172A]">Lapor ke Kanal Resmi</h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              Laporkan nomor rekening ke CekRekening.id (Kominfo) dan ajukan aduan ke Patroli Siber (Kepolisian RI).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
