import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | Waspadin",
  description:
    "Kebijakan privasi Waspadin mengenai login akun Google, analisis teks penipuan di perangkat, dan penyimpanan riwayat lokal.",
};

export default function PrivacyPolicyPage() {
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
            Kebijakan Privasi Waspadin
          </h1>
          <p className="text-sm text-slate-500">
            Terakhir diperbarui: Desember 2026
          </p>
        </header>

        <section className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              1. Data Akun Google yang Diakses
            </h2>
            <p>
              Saat Anda memilih masuk menggunakan akun Google, Waspadin hanya
              meminta izin akses profil dasar (<code>openid</code>,{" "}
              <code>email</code>, dan <code>profile</code>) berupa nama tampilan,
              alamat email terverifikasi, ID pengguna unik Google, dan URL foto
              profil. Waspadin tidak meminta akses ke email pribadi, kontak,
              Google Drive, maupun kata sandi akun Google Anda.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              2. Pengelolaan Cookie Sesi
            </h2>
            <p>
              Profil login Google Anda digunakan semata-mata untuk membentuk
              cookie sesi berstandar keamanan tinggi (<code>HttpOnly</code>,{" "}
              <code>SameSite=Lax</code>, dan bertanda tangan kriptografi) agar
              sesi Anda tetap aktif di Waspadin. Token akses Google tidak
              disimpan secara permanen dan tidak dibagikan ke pihak ketiga mana
              pun.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              3. Privasi Teks yang Dianalisis
            </h2>
            <p>
              Teks pesan panggilan kerja, tawaran beasiswa, maupun tautan yang
              Anda tempel di fitur Cek Cepat diproses langsung di peramban
              perangkat Anda dan tidak dikirim maupun disimpan ke server atau
              basis data eksternal.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              4. Penyimpanan dan Penghapusan Riwayat
            </h2>
            <p>
              Ringkasan riwayat hasil analisis hanya disimpan secara lokal di{" "}
              <code>localStorage</code> peramban Anda sendiri. Anda dapat
              menghapus riwayat kapan saja melalui menu Riwayat, keluar dari
              akun, atau menghapus data situs pada peramban.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1.5">
              5. Kontak Pengembang
            </h2>
            <p>
              Jika ada pertanyaan terkait privasi atau penggunaan aplikasi
              Waspadin, silakan hubungi pengembang melalui email:{" "}
              <a
                href="mailto:siagiannaufal101@gmail.com"
                className="text-[#0E4A4B] font-semibold underline"
              >
                siagiannaufal101@gmail.com
              </a>
              .
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
