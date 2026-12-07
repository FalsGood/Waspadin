import React, { useState } from "react";
import {
  EMERGENCY_INCIDENTS,
  IncidentType,
  EmergencyActionStep,
} from "@/data/emergencyHelp";
import {
  LifeBuoy,
  PhoneCall,
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  CheckSquare,
  Square,
  Sparkles,
} from "lucide-react";

export const EmergencyGuide: React.FC = () => {
  const [selectedIncident, setSelectedIncident] =
    useState<IncidentType>("money");
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [checkedChecklist, setCheckedChecklist] = useState<string[]>([]);

  const incident = EMERGENCY_INCIDENTS[selectedIncident];
  const steps = incident.steps;
  const currentStep = steps[activeStepIndex] || steps[0];

  const handleSelectIncident = (type: IncidentType) => {
    setSelectedIncident(type);
    setActiveStepIndex(0);
  };

  const toggleChecklist = (item: string) => {
    setCheckedChecklist((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handlePrevStep = () => {
    if (activeStepIndex > 0) {
      setActiveStepIndex(activeStepIndex - 1);
    }
  };

  const handleNextStep = () => {
    if (activeStepIndex < steps.length - 1) {
      setActiveStepIndex(activeStepIndex + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Pengantar Bantuan Darurat: terbuka di kanvas dengan aksen garis kiri */}
      <section className="border-l-4 border-[#C2410C] pl-4 sm:pl-5 py-1">
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#9A3412] tracking-tight">
            Terlanjur merespons pesan mencurigakan?
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#C2410C] leading-relaxed">
            {incident.reassurance}
          </p>
        </div>
      </section>

      {/* Pilihan: Apa yang sudah terjadi? (3 Kasus Utama) */}
      <section className="space-y-3 border-t border-[#E2DFD2] pt-5">
        <h2 className="text-sm font-bold text-[#0F172A]">
          Pilih apa yang baru saja terjadi:
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(["money", "data", "link"] as IncidentType[]).map((type) => {
            const inc = EMERGENCY_INCIDENTS[type];
            const isSelected = selectedIncident === type;

            return (
              <button
                key={type}
                type="button"
                onClick={() => handleSelectIncident(type)}
                className={`p-4 rounded-lg border text-left transition-all interactive-lift cursor-pointer ${
                  isSelected
                    ? "bg-[#C2410C] text-white border-[#C2410C]"
                    : "bg-white text-[#334155] border-[#D4D0C3] hover:border-[#C2410C]/50"
                }`}
                aria-pressed={isSelected}
              >
                <div className="font-extrabold text-sm sm:text-base mb-1">
                  {inc.title}
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    isSelected ? "text-[#FFEDD5]" : "text-[#64748B]"
                  }`}
                >
                  {inc.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          TAMPILAN KOMPUTER: DUA KOLOM (Kiri Daftar, Kanan Detail)
         ======================================================== */}
      <div className="hidden md:grid md:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Daftar Tahapan Berurutan (tanpa kotak kecil di tiap baris) */}
        <div className="md:col-span-5 bg-white rounded-xl p-5 border border-[#DEDAD0] space-y-3">
          <h3 className="text-xs font-bold text-[#475569] border-b border-[#ECE9DF] pb-2.5">
            Urutan Langkah Penanganan ({steps.length} Langkah)
          </h3>

          <div className="divide-y divide-[#ECE9DF]">
            {steps.map((st, index) => {
              const isActive = activeStepIndex === index;

              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  className={`w-full py-3 px-2.5 text-left transition-all flex items-start gap-3 cursor-pointer rounded-md ${
                    isActive
                      ? "bg-[#FFF7ED] border-l-4 border-[#C2410C]"
                      : "hover:bg-[#FAF9F5]"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 transition-colors ${
                      isActive
                        ? "bg-[#C2410C] text-white"
                        : "bg-[#ECE9DF] text-[#475569]"
                    }`}
                  >
                    {st.stepNumber}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#0F172A] block leading-snug">
                      {st.title}
                    </span>
                    <span className="text-[11px] text-[#64748B] block mt-0.5">
                      {st.summary}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Kolom Kanan: Detail Langkah Aktif & Kontak Terkait */}
        <div
          key={`${selectedIncident}-${currentStep.id}`}
          className="md:col-span-7 bg-white rounded-xl p-6 border border-[#DEDAD0] space-y-5 animate-panel-enter"
        >
          <div className="border-b border-[#ECE9DF] pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-md bg-[#C2410C] text-white font-bold text-xs flex items-center justify-center">
                {currentStep.stepNumber}
              </span>
              <span className="text-xs font-bold text-[#C2410C]">
                {currentStep.badge}
              </span>
            </div>
            <span className="text-xs text-[#64748B] tabular-nums">
              Langkah {currentStep.stepNumber} dari {steps.length}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-[#0F172A]">
              {currentStep.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              {currentStep.summary}
            </p>
          </div>

          {/* Uraian Instruksi Mendalam */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[#334155]">
              Panduan Tindakan:
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#475569]">
              {currentStep.detailedInstructions.map((inst, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C2410C] flex-shrink-0 mt-2" />
                  <span className="leading-relaxed">{inst}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Checklist Tindakan (garis pemisah bersih, tanpa kotak di dalam kotak) */}
          <div className="border-l-4 border-[#15803D] bg-[#F0FDF4]/60 pl-4 pr-3 py-3 rounded-r-lg space-y-2">
            <h4 className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#15803D]" />
              <span>Centang tindakan yang sudah kamu selesaikan:</span>
            </h4>
            <ul className="space-y-2 pt-1">
              {currentStep.checklistItems.map((chk, i) => {
                const isChecked = checkedChecklist.includes(chk);
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => toggleChecklist(chk)}
                      className="flex items-center gap-2 text-xs text-left text-[#334155] hover:text-[#0F172A] transition-colors cursor-pointer"
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-[#15803D] flex-shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-[#94A3B8] flex-shrink-0" />
                      )}
                      <span className={isChecked ? "line-through text-[#15803D]" : ""}>
                        {chk}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Daftar Kontak & Portal Aduan Resmi */}
          {currentStep.hotlines && currentStep.hotlines.length > 0 && (
            <div className="space-y-2 pt-3 border-t border-[#ECE9DF]">
              <h4 className="text-xs font-bold text-[#475569]">
                Kanal Bantuan / Pelaporan Resmi:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentStep.hotlines.map((hotline, idx) => (
                  <div
                    key={idx}
                    className="py-2 px-3 rounded-lg bg-[#FAF9F5] border border-[#E2DFD2] flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-[#0F172A] block">
                        {hotline.name}
                      </span>
                      <span className="text-[#64748B] font-mono text-[11px]">
                        {hotline.contact}
                      </span>
                    </div>
                    {hotline.type === "phone" ? (
                      <a
                        href={`tel:${hotline.contact}`}
                        className="px-2.5 py-1 rounded-md bg-[#E6F3F3] text-[#0E4A4B] font-bold text-[11px] flex items-center gap-1 hover:bg-[#0E4A4B] hover:text-white transition-colors"
                      >
                        <PhoneCall className="w-3 h-3" />
                        <span>Telepon</span>
                      </a>
                    ) : (
                      <a
                        href={hotline.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-md bg-white text-[#334155] font-bold text-[11px] flex items-center gap-1 hover:bg-[#0E4A4B] hover:text-white transition-colors border border-[#D4D0C3]"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Buka</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================
          TAMPILAN KHUSUS HP: SATU LANGKAH PER LAYAR (Step by Step)
         ======================================================== */}
      <div className="md:hidden space-y-4">
        {/* Indikator Progres Langkah di HP */}
        <div className="flex items-center justify-between border-b border-[#E2DFD2] pb-2.5">
          <span className="text-xs font-bold text-[#C2410C]">
            Langkah {activeStepIndex + 1} dari {steps.length}
          </span>
          <div className="flex gap-1.5">
            {steps.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  activeStepIndex === i ? "w-7 bg-[#C2410C]" : "w-4 bg-[#E2DFD2]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Kartu Tunggal Langkah Aktif */}
        <div
          key={`mob-${selectedIncident}-${currentStep.id}`}
          className="bg-white rounded-xl p-5 border border-[#DEDAD0] space-y-4 animate-panel-enter"
        >
          <div className="flex items-center justify-between">
            <span className="w-7 h-7 rounded-md bg-[#C2410C] text-white font-bold text-xs flex items-center justify-center">
              {currentStep.stepNumber}
            </span>
            <span className="text-xs font-bold text-[#C2410C]">
              {currentStep.badge}
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-[#0F172A] leading-snug">
              {currentStep.title}
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              {currentStep.summary}
            </p>
          </div>

          {/* Rincian Petunjuk */}
          <div className="space-y-2 pt-2 border-t border-[#ECE9DF]">
            <h4 className="text-xs font-bold text-[#334155]">
              Instruksi Segera:
            </h4>
            <ul className="space-y-2 text-xs text-[#475569]">
              {currentStep.detailedInstructions.map((inst, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C2410C] flex-shrink-0 mt-1.5" />
                  <span className="leading-relaxed">{inst}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Checklist Interaktif di HP */}
          <div className="border-l-4 border-[#15803D] bg-[#F0FDF4]/60 pl-3.5 pr-2.5 py-2.5 rounded-r-lg space-y-2">
            <h4 className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
              <span>Sudahkah kamu lakukan?</span>
            </h4>
            <ul className="space-y-2 pt-1">
              {currentStep.checklistItems.map((chk, i) => {
                const isChecked = checkedChecklist.includes(chk);
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => toggleChecklist(chk)}
                      className="w-full flex items-start gap-2 text-xs text-left text-[#334155] cursor-pointer"
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-[#15803D]" />
                        ) : (
                          <Square className="w-4 h-4 text-[#94A3B8]" />
                        )}
                      </div>
                      <span className={isChecked ? "line-through text-[#15803D]" : ""}>
                        {chk}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Kontak Aduan Darurat di HP */}
          {currentStep.hotlines && currentStep.hotlines.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[#ECE9DF]">
              <span className="text-xs font-bold text-[#475569] block">
                Kontak Aduan Terkait:
              </span>
              <div className="divide-y divide-[#ECE9DF]">
                {currentStep.hotlines.map((hotline, idx) => (
                  <div
                    key={idx}
                    className="py-2.5 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-[#0F172A] block">
                        {hotline.name}
                      </span>
                      <span className="text-[#64748B] font-mono text-[11px]">
                        {hotline.contact}
                      </span>
                    </div>
                    {hotline.type === "phone" ? (
                      <a
                        href={`tel:${hotline.contact}`}
                        className="px-3 py-1.5 rounded-md bg-[#E6F3F3] text-[#0E4A4B] font-bold text-xs flex items-center gap-1"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Telepon</span>
                      </a>
                    ) : (
                      <a
                        href={hotline.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-md bg-[#FAF9F5] text-[#334155] font-bold text-xs flex items-center gap-1 border border-[#D4D0C3]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Buka</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tombol Navigasi Antar Langkah di HP */}
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#ECE9DF]">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              onClick={handlePrevStep}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1 border transition-colors ${
                activeStepIndex === 0
                  ? "border-[#E2DFD2] text-[#94A3B8] opacity-50 cursor-not-allowed"
                  : "border-[#D4D0C3] text-[#334155] hover:bg-[#FAF9F5] cursor-pointer"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              disabled={activeStepIndex === steps.length - 1}
              onClick={handleNextStep}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-[0.98] ${
                activeStepIndex === steps.length - 1
                  ? "bg-[#15803D] text-white"
                  : "bg-[#C2410C] text-white hover:bg-[#9A3412] cursor-pointer"
              }`}
            >
              <span>
                {activeStepIndex === steps.length - 1
                  ? "Langkah Terakhir"
                  : "Langkah Berikutnya"}
              </span>
              {activeStepIndex < steps.length - 1 && (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
