import React, { useState, useMemo } from "react";
import { PRESET_TEST_CASES, PresetTestCase } from "@/data/presets";
import { analyzeSuspiciousText, AnalysisResult } from "@/utils/checkerEngine";
import { RedFlagHighlighter } from "@/components/checker/RedFlagHighlighter";
import { RiskResultCard } from "@/components/checker/RiskResultCard";
import { VerificationChecklist } from "@/components/checker/VerificationChecklist";
import { useAuth } from "@/context/AuthContext";
import {
  Search,
  RotateCcw,
  Sparkles,
  Briefcase,
  Gift,
  Eye,
  Edit3,
  LogIn,
  CheckCircle2,
} from "lucide-react";

interface QuickCheckerProps {
  onGoToEmergency: () => void;
  onGoToHistory: () => void;
}

export const QuickChecker: React.FC<QuickCheckerProps> = ({
  onGoToEmergency,
  onGoToHistory,
}) => {
  const { addHistoryFromAnalysis } = useAuth();
  const [inputText, setInputText] = useState<string>("");
  const [category, setCategory] = useState<"loker" | "bantuan">("loker");
  const [activeViewMode, setActiveViewMode] = useState<"edit" | "highlight">(
    "edit"
  );
  const [hasAnalyzed, setHasAnalyzed] = useState<boolean>(false);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [transitionTick, setTransitionTick] = useState<number>(0);

  // Analisis otomatis saat ada teks
  const analysisResult: AnalysisResult = useMemo(() => {
    return analyzeSuspiciousText(inputText, category);
  }, [inputText, category]);

  // Handler memilih contoh preset
  const handleSelectPreset = (preset: PresetTestCase) => {
    setInputText(preset.text);
    setCategory(preset.category);
    setHasAnalyzed(true);
    setActiveViewMode("highlight");
    setActivePresetId(preset.id);
    setTransitionTick((t) => t + 1);

    // Simpan ringkasan analisis secara otomatis ke riwayat
    const res = analyzeSuspiciousText(preset.text, preset.category);
    addHistoryFromAnalysis(res);
  };

  const handleClear = () => {
    setInputText("");
    setHasAnalyzed(false);
    setActiveViewMode("edit");
    setActivePresetId(null);
  };

  const handleManualAnalyze = () => {
    if (inputText.trim()) {
      setHasAnalyzed(true);
      setActiveViewMode("highlight");
      setTransitionTick((t) => t + 1);
      addHistoryFromAnalysis(analysisResult);
    }
  };

  return (
    <div className="space-y-6">
      {/* Pengantar Cek Cepat: duduk langsung di atas kanvas tanpa kotak pembungkus */}
      <section className="border-b border-[#E2DFD2] pb-5">
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E4A4B] tracking-tight leading-tight">
            Cek Teks Lowongan Kerja &amp; Bantuan Dana
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Tempel pesan tawaran kerja atau pesan beasiswa yang kamu terima. Kami menyorot indikator pemerasan biaya tiket, janji tidak realistis, desakan waktu, serta tautan berbahaya secara aman.
          </p>
        </div>
      </section>

      {/* Preset Test Cases sebagai tautan teks bersih tanpa chip pastel */}
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5 text-xs sm:text-sm">
        <span className="font-semibold text-[#475569]">
          Coba contoh pesan:
        </span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {PRESET_TEST_CASES.map((preset, idx) => {
            const isSelected = activePresetId === preset.id;
            return (
              <React.Fragment key={preset.id}>
                {idx > 0 && (
                  <span className="text-[#CBD5E1] select-none" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  aria-pressed={isSelected}
                  className={`font-bold underline underline-offset-4 transition-all duration-200 cursor-pointer active:scale-[0.97] ${
                    isSelected
                      ? "text-[#0F172A] decoration-[#FFE14D] decoration-[3px]"
                      : "text-[#0E4A4B] decoration-[#CBD5E1] hover:decoration-[#0E4A4B] hover:text-[#0A3738]"
                  }`}
                >
                  {preset.label}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Tata Letak Dua Kolom Komputer, Satu Kolom HP (dipertahankan) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Input, Kategori & Highlighter */}
        <div className="lg:col-span-7 bg-white rounded-xl p-5 sm:p-6 border border-[#DEDAD0] space-y-4">
          {/* Pemilihan Kategori */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECE9DF] pb-4">
            <span className="text-xs font-bold text-[#334155]">
              Kategori pesan:
            </span>
            <div className="inline-flex items-center gap-1 bg-[#F3F1EA] p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setCategory("loker")}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all duration-150 cursor-pointer active:scale-[0.98] ${
                  category === "loker"
                    ? "bg-[#0E4A4B] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Lowongan Kerja</span>
              </button>

              <button
                type="button"
                onClick={() => setCategory("bantuan")}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all duration-150 cursor-pointer active:scale-[0.98] ${
                  category === "bantuan"
                    ? "bg-[#0E4A4B] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bantuan / Dana / Beasiswa</span>
              </button>
            </div>
          </div>

          {/* Pengalih Mode: Edit Teks vs Sorotan Red-Flags */}
          <div className="flex items-center justify-between">
            <label htmlFor="user-text-input" className="text-xs font-bold text-[#0F172A]">
              Teks Pengumuman atau Pesan Masuk:
            </label>
            {inputText.trim() && (
              <div className="flex items-center gap-1 bg-[#F3F1EA] p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveViewMode("edit")}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                    activeViewMode === "edit"
                      ? "bg-white text-[#0F172A] shadow-2xs"
                      : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  <Edit3 className="w-3 h-3" aria-hidden="true" />
                  <span>Ketik/Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveViewMode("highlight")}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                    activeViewMode === "highlight"
                      ? "bg-[#FFE14D] text-[#0F172A] font-bold"
                      : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  <Eye className="w-3 h-3" aria-hidden="true" />
                  <span>Sorot Frasa ({analysisResult.spans.length})</span>
                </button>
              </div>
            )}
          </div>

          {/* Area Teks Input atau Penyorot */}
          {activeViewMode === "edit" ? (
            <textarea
              id="user-text-input"
              rows={8}
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setActivePresetId(null);
                if (!hasAnalyzed && e.target.value.trim()) {
                  setHasAnalyzed(true);
                }
              }}
              placeholder="Ketik atau tempel teks pesan panggilan kerja, pengumuman bantuan, pesan WhatsApp, atau SMS di sini..."
              className="w-full p-3.5 rounded-lg border border-[#D4D0C3] bg-[#FAF9F5]/50 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#0E4A4B] focus:ring-1 focus:ring-[#0E4A4B] focus:outline-none transition-all resize-y"
            />
          ) : (
            <RedFlagHighlighter
              key={transitionTick}
              rawText={inputText}
              spans={analysisResult.spans}
            />
          )}

          {/* Tombol Aksi */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
            <button
              type="button"
              disabled={!inputText.trim()}
              onClick={handleManualAnalyze}
              className={`w-full sm:flex-1 py-3 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.985] ${
                inputText.trim()
                  ? "bg-[#0E4A4B] text-white hover:bg-[#0A3738] cursor-pointer"
                  : "bg-[#E2DFD2] text-[#64748B] cursor-not-allowed"
              }`}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Analisis Risiko Sekarang</span>
            </button>

            {inputText && (
              <button
                type="button"
                onClick={handleClear}
                className="w-full sm:w-auto px-4 py-3 rounded-lg border border-[#D4D0C3] text-[#475569] text-sm font-semibold hover:bg-[#FAF9F5] flex items-center justify-center gap-1.5 transition-colors active:scale-[0.985] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Bersihkan</span>
              </button>
            )}
          </div>

          <p className="text-xs text-[#64748B] text-center pt-1">
            Privasi terlindungi: teks dianalisis langsung di perangkatmu tanpa disimpan ke server.
          </p>
        </div>

        {/* Kolom Kanan: Hasil Analisis & Safe Verification Checklist */}
        <div className="lg:col-span-5 space-y-5">
          {inputText.trim() ? (
            <div key={transitionTick} className="space-y-5 animate-panel-enter">
              {/* Hasil Analisis Risiko */}
              <RiskResultCard result={analysisResult} />

              {/* Safe Verification Checklist */}
              <VerificationChecklist category={category} />

              {/* Catatan Riwayat Lokal (ringkas, tanpa kotak isian pastel) */}
              <div className="border-l-4 border-[#0E4A4B] pl-4 py-1 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0E4A4B]">
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>Hasil dicatat ke riwayat lokal</span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Ringkasan temuan sudah tersimpan di riwayat perangkatmu tanpa menyimpan teks asli.
                </p>
                <button
                  type="button"
                  onClick={onGoToHistory}
                  className="text-xs font-bold text-[#0E4A4B] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Buka Panel Riwayat Analisis</span>
                </button>
              </div>

              {/* Pintasan ke Terlanjur Gimana jika risiko tinggi */}
              {analysisResult.riskLevel !== "safe" && (
                <div className="border-l-4 border-[#C2410C] pl-4 py-1 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#9A3412]">
                      Sudah terlanjur merespons pesan ini?
                    </p>
                    <p className="text-[11px] text-[#475569]">
                      Buka panduan cepat untuk mengamankan data dan rekeningmu.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onGoToEmergency}
                    className="px-3.5 py-2 rounded-lg bg-[#C2410C] text-white text-xs font-bold whitespace-nowrap hover:bg-[#9A3412] transition-colors active:scale-[0.98] cursor-pointer"
                  >
                    Buka Panduan
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Kondisi Kosong (Empty State) */
            <div className="rounded-xl p-6 sm:p-8 border border-dashed border-[#D4D0C3] bg-white/50 text-center space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#E6F3F3] text-[#0E4A4B] flex items-center justify-center mx-auto">
                <Search className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-sm sm:text-base text-[#0F172A]">
                Hasil Pemeriksaan Akan Muncul di Sini
              </h3>
              <p className="text-xs text-[#64748B] max-w-xs mx-auto leading-relaxed">
                Ketik atau tempel teks di kolom sebelah kiri, atau klik salah satu contoh kasus di atas untuk melihat simulasi deteksi risiko.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
