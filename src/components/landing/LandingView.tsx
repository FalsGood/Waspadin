"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mascot } from "@/components/common/Mascot";
import { ARTICLES_DATA, getValidArticleSource } from "@/data/articles";
import {
  LifeBuoy,
  Lock,
  ArrowRight,
  FileText,
  Globe,
} from "lucide-react";

interface LandingViewProps {
  onStartCheck: () => void;
  onGoToEmergency: () => void;
  onGoToAuth: () => void;
  onGoToArticles: () => void;
}

// Ambil 3 artikel pertama; prioritaskan jenis_sumber "Instansi resmi" lebih dulu
const PREVIEW_ARTICLES = (() => {
  const official = ARTICLES_DATA.filter(
    (a) => a.jenis_sumber === "Instansi resmi"
  );
  const rest = ARTICLES_DATA.filter(
    (a) => a.jenis_sumber !== "Instansi resmi"
  );
  return [...official, ...rest].slice(0, 3);
})();

export const LandingView: React.FC<LandingViewProps> = ({
  onStartCheck,
  onGoToEmergency,
  onGoToAuth,
  onGoToArticles,
}) => {
  const mascotRef = useRef<HTMLButtonElement | null>(null);
  const [lookOffset, setLookOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [isBlinking, setIsBlinking] = useState<boolean>(false);
  const [isReacting, setIsReacting] = useState<boolean>(false);

  // Sapaan kedip singkat satu kali setelah loading pembuka selesai
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const blinkStart = window.setTimeout(() => setIsBlinking(true), 1750);
    const blinkEnd = window.setTimeout(() => setIsBlinking(false), 1930);

    return () => {
      window.clearTimeout(blinkStart);
      window.clearTimeout(blinkEnd);
    };
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!mascotRef.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = mascotRef.current.getBoundingClientRect();
    if (rect.width === 0) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const nx = Math.max(-1, Math.min(1, (e.clientX - centerX) / 220));
    const ny = Math.max(-1, Math.min(1, (e.clientY - centerY) / 160));
    setLookOffset({ x: nx, y: ny });
  };

  const handleHeroMouseLeave = () => {
    setLookOffset({ x: 0, y: 0 });
  };

  const handleMascotTap = () => {
    setIsBlinking(true);
    setIsReacting(true);
    window.setTimeout(() => setIsBlinking(false), 160);
    window.setTimeout(() => setIsReacting(false), 380);
  };

  return (
    <div className="space-y-11 sm:space-y-14">
      {/* Hero Section: tata letak tetap (teks kiri, maskot kanan), duduk lega tanpa kotak pembungkus */}
      <section
        className="relative border-b border-[#E2DFD2] pb-8 sm:pb-10 pt-2"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        <div className="max-w-3xl space-y-5 lg:pr-44">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0E4A4B] tracking-tight leading-[1.15]">
            Dapat tawaran kerja atau bantuan?{" "}
            <span className="inline-block border-b-4 border-[#FFE14D] pb-0.5">
              Cek dulu sebelum percaya.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl font-normal">
            Waspadin membantu pelajar dan pencari kerja mengenali penipuan lowongan kerja dan bantuan atau beasiswa palsu sebelum menjadi korban.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onStartCheck}
              className="px-6 py-3.5 rounded-lg bg-[#0E4A4B] text-white font-bold text-sm sm:text-base hover:bg-[#0A3738] transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Mulai Cek Sekarang</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onGoToEmergency}
              className="px-5 py-3.5 rounded-lg border border-[#C2410C]/50 bg-transparent text-[#9A3412] font-bold text-sm sm:text-base hover:bg-[#C2410C] hover:text-white hover:border-[#C2410C] transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
            >
              <LifeBuoy className="w-4 h-4" aria-hidden="true" />
              <span>Terlanjur Jadi Korban?</span>
            </button>
          </div>

          {/* Catatan Privasi Singkat Sesuai Aturan */}
          <div className="flex items-center gap-2 text-xs text-[#64748B] pt-1">
            <Lock className="w-3.5 h-3.5 text-[#0E4A4B]" aria-hidden="true" />
            <span>Teks pesanmu tidak disimpan. Riwayat hanya berisi ringkasan.</span>
          </div>
        </div>

        {/* Maskot Interaktif di Kanan */}
        <button
          ref={mascotRef}
          type="button"
          onClick={handleMascotTap}
          className={`hidden lg:block absolute right-6 bottom-6 animate-mascot-greet transition-transform duration-200 hover:-translate-y-1 active:scale-95 cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E4A4B] ${
            isReacting ? "-translate-y-1.5 scale-105" : ""
          }`}
          aria-label="Sapa maskot Si Waspada"
          title="Klik untuk menyapa Si Waspada"
        >
          <Mascot
            size={175}
            interactive
            lookX={lookOffset.x}
            lookY={lookOffset.y}
            isBlinking={isBlinking}
          />
        </button>
      </section>

      {/* Bagian Cara Kerja 3 Langkah (3 kolom tetap, tampil terbuka tanpa kartu kembar) */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Cara Kerja Waspadin
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Langkah 1 */}
          <div className="border-t-2 border-[#0E4A4B] pt-4 space-y-2">
            <span className="font-display text-2xl font-extrabold text-[#0E4A4B] block">
              01
            </span>
            <h3 className="text-base font-extrabold text-[#0F172A]">
              Tempel Pesan
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Salin dan tempel pesan panggilan kerja, surat seleksi PDF, pesan WhatsApp, atau informasi beasiswa yang kamu terima.
            </p>
          </div>

          {/* Langkah 2 */}
          <div className="border-t-2 border-[#EAB308] pt-4 space-y-2">
            <span className="font-display text-2xl font-extrabold text-[#B45309] block">
              02
            </span>
            <h3 className="text-base font-extrabold text-[#0F172A]">
              Lihat Bagian yang Mencurigakan
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Mesin kami otomatis menyorot frasa biaya tiket, desakan waktu, atau pola tautan berbahaya tanpa pernah membuka tautan tersebut.
            </p>
          </div>

          {/* Langkah 3 */}
          <div className="border-t-2 border-[#15803D] pt-4 space-y-2">
            <span className="font-display text-2xl font-extrabold text-[#15803D] block">
              03
            </span>
            <h3 className="text-base font-extrabold text-[#0F172A]">
              Ikuti Langkah Aman
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Gunakan Safe Verification Checklist dan rekomendasi kanal resmi sebelum kamu mengirim uang atau membagikan data identitas.
            </p>
          </div>
        </div>
      </section>

      {/* Seksi Pratinjau Artikel */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
            Artikel &amp; Panduan Perlindungan Mandiri
          </h2>
          <button
            type="button"
            onClick={onGoToArticles}
            className="text-xs sm:text-sm font-bold text-[#0E4A4B] hover:underline flex items-center gap-1 cursor-pointer flex-shrink-0"
          >
            <span>Lihat semua artikel</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PREVIEW_ARTICLES.map((article) => {
            const source = getValidArticleSource(article.url, article.id);
            return (
              <button
                key={article.id}
                type="button"
                onClick={onGoToArticles}
                className="bg-white rounded-lg p-5 border border-[#DEDAD0] space-y-3 text-left interactive-lift hover:border-[#0E4A4B]/50 hover:shadow-md cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E4A4B] flex flex-col justify-between"
                aria-label={`Baca artikel: ${article.judul}`}
              >
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[#0E4A4B] text-[11px] font-bold">
                    <FileText className="w-3 h-3" aria-hidden="true" />
                    {article.jenis_sumber}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A] leading-snug line-clamp-2">
                    {article.judul}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                    {article.ringkasan}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#ECE9DF] space-y-0.5">
                  <p className="text-xs font-bold text-[#0E4A4B]">
                    {article.sumber}
                  </p>
                  {source && (
                    <p className="text-[11px] text-[#64748B] flex items-center gap-1">
                      <Globe className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                      <span>{source.domain}</span>
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bagian Terlanjur Gimana: strip bersih dengan aksen garis kiri */}
      <section className="border-l-4 border-[#C2410C] bg-white border-y border-r border-[#DEDAD0] rounded-r-lg p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#9A3412] tracking-tight">
              Sudah terlanjur merespons atau mengirim uang?
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Tarik napas dalam-dalam. Halaman bantuan darurat kami selalu terbuka tanpa perlu login. Pelajari langkah pengamanan akun perbankan, pemblokiran rekening penipu, dan pelaporan siber resmi.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToEmergency}
            className="px-5 py-3 rounded-lg bg-[#C2410C] text-white font-bold text-sm hover:bg-[#9A3412] transition-all active:scale-[0.98] flex items-center justify-center gap-2 flex-shrink-0 cursor-pointer"
          >
            <LifeBuoy className="w-4 h-4" aria-hidden="true" />
            <span>Buka Panduan Darurat</span>
          </button>
        </div>
      </section>

      {/* Ajakan Masuk / Daftar Akun */}
      <section className="border-t border-[#E2DFD2] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg font-extrabold text-[#0F172A]">
            Siap memeriksa pesan atau tawaran kerja?
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Daftar gratis atau masuk dengan akun Google untuk mulai menggunakan Cek Cepat dan Kamus Modus.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToAuth}
          className="px-5 py-3 rounded-lg bg-[#0E4A4B] text-white text-xs sm:text-sm font-bold hover:bg-[#0A3738] transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
        >
          <span>Masuk atau Daftar</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
};
