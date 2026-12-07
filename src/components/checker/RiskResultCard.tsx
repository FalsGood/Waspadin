import React from "react";
import { AnalysisResult } from "@/utils/checkerEngine";
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Link2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface RiskResultCardProps {
  result: AnalysisResult;
}

export const RiskResultCard: React.FC<RiskResultCardProps> = ({ result }) => {
  const isDanger = result.riskLevel === "danger";
  const isWarning = result.riskLevel === "warning";
  const isSafe = result.riskLevel === "safe";

  // Konfigurasi warna status risiko (border kiri fungsional, tanpa kotak bertumpuk)
  let bannerStyle = "bg-[#F0FDF4] text-[#15803D] border-[#15803D]";
  let icon = <CheckCircle2 className="w-5 h-5 text-[#15803D]" aria-hidden="true" />;

  if (isDanger) {
    bannerStyle = "bg-[#FEF2F2] text-[#B91C1C] border-[#D93A1F]";
    icon = <ShieldAlert className="w-5 h-5 text-[#D93A1F]" aria-hidden="true" />;
  } else if (isWarning) {
    bannerStyle = "bg-[#FFFBEB] text-[#92400E] border-[#EAB308]";
    icon = <AlertTriangle className="w-5 h-5 text-[#B45309]" aria-hidden="true" />;
  }

  return (
    <div className="bg-white rounded-xl p-5 sm:p-6 border border-[#DEDAD0] space-y-5">
      {/* Status Risiko: pakai aksen garis kiri fungsional */}
      <div className={`p-3.5 rounded-r-lg border-l-4 flex items-start gap-3 ${bannerStyle}`}>
        <div className="flex-shrink-0 mt-0.5">{icon}</div>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-xs font-semibold opacity-85">
              Tingkat Risiko:
            </span>
            <span className="text-sm font-extrabold">{result.riskTitle}</span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">{result.riskSummary}</p>
        </div>
      </div>

      {/* Catatan Penting Verifikasi Mandiri (Bukan vonis mutlak) */}
      <p className="text-[11px] text-[#64748B] leading-snug">
        * Hasil ini berbasis deteksi pola kalimat dan bukan jaminan mutlak. Selalu verifikasi lewat kanal resmi instansi atau perusahaan terkait.
      </p>

      {/* Analisis Tautan: daftar bersih dengan pemisah garis tipis */}
      {result.detectedUrls.length > 0 && (
        <div className="pt-3 border-t border-[#ECE9DF] space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
            <span className="flex items-center gap-1.5">
              <Link2 className="w-4 h-4 text-[#0E4A4B]" aria-hidden="true" />
              <span>Analisis Tautan ({result.detectedUrls.length})</span>
            </span>
            <span className="text-[11px] text-[#64748B] font-medium">
              Tautan tidak dibuka
            </span>
          </div>
          <ul className="divide-y divide-[#ECE9DF]">
            {result.detectedUrls.map((url, i) => {
              const analysis = result.urlAnalyses?.find((a) => a.url === url) || {
                url,
                domain: url,
                isSuspicious: false,
                label: "Netral",
                reason: "Tidak ada pola mencurigakan pada domain. Tetap verifikasi lewat kanal resmi.",
              };

              const labelColor = analysis.severity === "danger"
                ? "text-[#B91C1C]"
                : analysis.severity === "warning"
                ? "text-[#B45309]"
                : "text-[#15803D]";

              return (
                <li
                  key={i}
                  className="py-2.5 text-xs flex flex-col gap-1"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <code className="text-[#0E4A4B] font-mono break-all">{url}</code>
                    <span className={`text-[11px] font-bold ${labelColor} self-start sm:self-auto`}>
                      {analysis.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B] leading-snug">
                    {analysis.reason}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Daftar Temuan Spesifik Red-Flags: tanpa kotak berlapis */}
      {result.findings.length > 0 ? (
        <div className="pt-3 border-t border-[#ECE9DF] space-y-2">
          <h4 className="text-xs font-bold text-[#334155]">
            Poin Temuan Spesifik ({result.findings.length})
          </h4>
          <ul className="divide-y divide-[#ECE9DF]">
            {result.findings.map((f, i) => (
              <li
                key={i}
                className="py-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#0F172A] flex items-center gap-1.5">
                    {f.severity === "danger" ? (
                      <AlertCircle className="w-3.5 h-3.5 text-[#D93A1F] flex-shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 text-[#B45309] flex-shrink-0" aria-hidden="true" />
                    )}
                    <span>{f.title}</span>
                  </span>
                  <span
                    className={`text-[11px] font-bold flex-shrink-0 ${
                      f.severity === "danger"
                        ? "text-[#D93A1F]"
                        : "text-[#B45309]"
                    }`}
                  >
                    {f.severity === "danger" ? "Bahaya" : "Hati-hati"}
                  </span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">{f.reason}</p>
                <p className="text-[11px] font-semibold text-[#0E4A4B]">
                  Saran: {f.recommendation}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="border-t border-[#ECE9DF] pt-3 text-xs text-[#166534] space-y-1">
          <p className="font-bold">Tidak ada frasa red-flag umum yang terdeteksi.</p>
          <p className="text-[#475569]">
            Pastikan kamu tetap memverifikasi nomor kontak dan portal pendaftaran lewat situs resmi lembaga bersangkutan.
          </p>
        </div>
      )}
    </div>
  );
};
