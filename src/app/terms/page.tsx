import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Ketentuan Layanan | Waspadin",
  description:
    "Ketentuan layanan dan batasan tanggung jawab penggunaan aplikasi edukasi anti-penipuan Waspadin.",
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#FAF9F5] text-[#0F172A] px-4 py-10 sm:py-14">
      <article className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E4A4B] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Waspadin
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E4A4B]">
            <ShieldCheck className="w-4 h-4" />
            Waspadin
          </span>
        </div>

        <header className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Ketentuan Layanan Waspadin
          </h1>
          <p className="text-sm text-slate-500">
            Terakhir diperbarui: Desember 2026
          </p>
        </header>

        <section className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              1. Tujuan Layanan
            </h2>
            <p>
              Waspadin adalah platform edukasi dan analisis indikasi awal untuk
              membantu pelajar dan pencari kerja mengenali pola penipuan
              lowongan kerja serta program bantuan atau beasiswa palsu sebelum
              mengirimkan uang atau data pribadi.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              2. Batasan Hasil Analisis
            </h2>
            <p>
              Skor risiko dan sorotan frasa pada Waspadin disusun berdasarkan
              aturan deteksi pola teks serta tautan yang sering dipakai pelaku
              penipuan. Hasil analisis bersifat panduan awal dan edukasi, bukan
              jaminan hukum atau verifikasi resmi atas suatu instansi. Pengguna
              tetap disarankan melakukan verifikasi ke kanal resmi perusahaan
              atau instansi terkait.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              3. Penggunaan yang Wajar
            </h2>
            <p>
              Anda setuju untuk menggunakan Waspadin hanya untuk kepentingan
              perlindungan pribadi dan edukasi, serta tidak menyalahgunakan
              layanan autentikasi maupun mencoba mengganggu ketersediaan situs.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              4. Kontak
            </h2>
            <p>
              Pertanyaan mengenai ketentuan layanan ini dapat dikirimkan ke{" "}
              <a
                href="mailto:siagiannaufal101@gmail.com"
                className="text-[#0E4A4B] font-semibold underline"
              >
                siagiannaufal101@gmail.com
              </a>
              . Lihat juga{" "}
              <Link href="/privacy" className="text-[#0E4A4B] font-semibold underline">
                Kebijakan Privasi
              </Link>
              .
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
