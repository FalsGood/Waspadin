import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { HistoryEntry } from "@/types/history";
import { HistoryDetailModal } from "@/components/history/HistoryDetailModal";
import { UserAvatar } from "@/components/common/UserAvatar";
import {
  UserCheck,
  ShieldCheck,
  Trash2,
  LogIn,
  LogOut,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  FileQuestion,
  Search,
  UserX,
} from "lucide-react";

interface HistoryViewProps {
  onGoToChecker: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ onGoToChecker }) => {
  const {
    user,
    history,
    isAuthenticated,
    logout,
    deleteAccount,
    deleteHistoryItem,
    clearAllHistory,
  } = useAuth();

  const [selectedEntry, setSelectedEntry] = useState<HistoryEntry | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState<boolean>(false);

  return (
    <div className="space-y-6">
      {/* Pengantar Akun & Riwayat: terbuka di atas kanvas */}
      <section className="border-b border-[#E2DFD2] pb-5">
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E4A4B] tracking-tight">
            Riwayat Analisis Risiko Anda
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Data riwayat tersimpan dan terisolasi khusus untuk akunmu. Pengguna lain tidak memiliki akses terhadap catatan ini, dan pesan aslimu tidak pernah disimpan di server.
          </p>
        </div>
      </section>

      {/* Strip Status Profil & Tombol Keluar */}
      <section className="border-b border-[#E2DFD2] pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <UserAvatar
              name={user.name}
              avatarUrl={user.avatarUrl}
              sizeClass="w-11 h-11"
              pixelSize={44}
              roundedClass="rounded-lg"
              textSizeClass="text-base"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-base text-[#0F172A]">
                  {user.name}
                </span>
                <span className="text-xs font-semibold text-[#15803D]">
                  · {user.authProvider === "google" ? "Akun Google" : "Akun Terverifikasi"}
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                {user.email || "Pengguna Terdaftar Waspadin"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={logout}
              className="px-4 py-2 rounded-lg border border-[#D4D0C3] bg-white text-[#475569] hover:border-[#0E4A4B] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Keluar Akun</span>
            </button>

            <button
              type="button"
              onClick={() => setShowDeleteAccountConfirm(true)}
              className="px-3.5 py-2 rounded-lg border border-[#FECACA] bg-white text-[#B91C1C] hover:bg-[#FEE2E2] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <UserX className="w-4 h-4" aria-hidden="true" />
              <span>Hapus Akun</span>
            </button>
          </div>
        </div>
      </section>

      {/* Dialog Konfirmasi Hapus Akun */}
      {showDeleteAccountConfirm && (
        <div className="p-4 border-l-4 border-[#B91C1C] bg-[#FEE2E2] rounded-r-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-panel-enter">
          <div className="text-xs text-[#B91C1C]">
            <strong>Hapus akun beserta seluruh data riwayat secara permanen?</strong>
            <p>Akunmu akan dihapus dari sistem dan kamu akan dikembalikan ke halaman beranda.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDeleteAccountConfirm(false)}
              className="px-3 py-1.5 rounded-lg border border-[#D4D0C3] bg-white text-xs font-semibold text-[#475569] hover:bg-[#FAF9F5] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => {
                deleteAccount();
                setShowDeleteAccountConfirm(false);
              }}
              className="px-3.5 py-1.5 rounded-lg bg-[#B91C1C] text-white text-xs font-bold hover:bg-[#991B1B] cursor-pointer"
            >
              Ya, Hapus Akun Saya
            </button>
          </div>
        </div>
      )}

      {/* Jaminan Privasi Ringkasan Saja */}
      <section className="border-l-4 border-[#0E4A4B] pl-4 py-1 space-y-1">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0E4A4B]">
          <ShieldCheck className="w-4 h-4 text-[#0E4A4B]" aria-hidden="true" />
          <span>Aturan Privasi: Teks Asli Pesan Tidak Pernah Disimpan</span>
        </div>
        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
          Riwayat hanya menyimpan <strong>ringkasan analisis risiko</strong> (kategori, tingkat risiko, skor, dan poin temuan). Isi teks lowongan, nomor telepon pengirim, atau dokumen pribadi <strong>TIDAK PERNAH dicatat</strong> di server kami.
        </p>
      </section>

      {/* Toolbar Riwayat: Jumlah Catatan & Aksi Hapus */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#0F172A]">
            Daftar Catatan Riwayat ({history.length})
          </span>
          <span className="text-xs text-[#15803D] font-semibold">
            · Terisolasi untuk akun ini
          </span>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={() => setShowClearConfirm(true)}
            className="px-3 py-1.5 rounded-lg border border-[#FECACA] bg-white text-[#B91C1C] hover:bg-[#FEE2E2] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Hapus Semua Riwayat</span>
          </button>
        )}
      </div>

      {/* Dialog Konfirmasi Hapus Semua Riwayat */}
      {showClearConfirm && (
        <div className="p-4 border-l-4 border-[#C2410C] bg-[#FFF7ED] rounded-r-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-panel-enter">
          <div className="text-xs text-[#9A3412]">
            <strong>Apakah kamu yakin ingin menghapus seluruh riwayat pengecekan akun ini?</strong>
            <p>Seluruh catatan analisis akan dibersihkan secara permanen.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowClearConfirm(false)}
              className="px-3 py-1.5 rounded-lg border border-[#D4D0C3] bg-white text-xs font-semibold text-[#475569] hover:bg-[#FAF9F5] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => {
                clearAllHistory();
                setShowClearConfirm(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#B91C1C] text-white text-xs font-bold hover:bg-[#991B1B] cursor-pointer"
            >
              Ya, Bersihkan Riwayat
            </button>
          </div>
        </div>
      )}

      {/* Konten Riwayat */}
      {history.length > 0 ? (
        <>
          {/* ========================================================
              TAMPILAN KOMPUTER: TABEL BERSIH (Desktop Table)
             ======================================================== */}
          <div className="hidden md:block bg-white rounded-xl border border-[#DEDAD0] overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAF9F5] border-b border-[#DEDAD0] text-[#475569] font-bold">
                  <th scope="col" className="py-3 px-4">Waktu Analisis</th>
                  <th scope="col" className="py-3 px-4">Kategori</th>
                  <th scope="col" className="py-3 px-4">Status Risiko</th>
                  <th scope="col" className="py-3 px-4">Ringkasan Poin Temuan</th>
                  <th scope="col" className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE9DF]">
                {history.map((entry) => {
                  const isDanger = entry.riskLevel === "danger";
                  const isWarning = entry.riskLevel === "warning";

                  return (
                    <tr
                      key={entry.id}
                      className="hover:bg-[#FAF9F5] transition-colors"
                    >
                      <td className="py-3.5 px-4 text-[#64748B] whitespace-nowrap">
                        {entry.formattedDate}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap text-[#334155] font-semibold">
                        {entry.category === "loker" ? "Lowongan Kerja" : "Bantuan / Dana"}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-bold text-xs ${
                            isDanger
                              ? "text-[#B91C1C]"
                              : isWarning
                              ? "text-[#B45309]"
                              : "text-[#15803D]"
                          }`}
                        >
                          {isDanger ? (
                            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : isWarning ? (
                            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{entry.riskTitle}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-[#475569] max-w-xs truncate">
                        {entry.keyFindings.length > 0 ? (
                          <span>
                            {entry.keyFindings.map((f) => f.title).join(", ")}
                          </span>
                        ) : (
                          <span className="text-[#15803D]">
                            Tidak ada temuan red-flag
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedEntry(entry)}
                            className="px-2.5 py-1 rounded-md border border-[#D4D0C3] text-[#0E4A4B] hover:bg-[#E6F3F3] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Rincian
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteHistoryItem(entry.id)}
                            className="p-1 rounded-md text-[#94A3B8] hover:text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                            aria-label="Hapus catatan riwayat ini"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* ========================================================
              TAMPILAN HP: KARTU RIWAYAT (Mobile Cards)
             ======================================================== */}
          <div className="md:hidden space-y-3">
            {history.map((entry) => {
              const isDanger = entry.riskLevel === "danger";
              const isWarning = entry.riskLevel === "warning";

              return (
                <div
                  key={entry.id}
                  className="bg-white rounded-lg p-4 border border-[#DEDAD0] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#334155]">
                      {entry.category === "loker" ? "Lowongan Kerja" : "Bantuan / Dana"}
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      {entry.formattedDate}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div
                      className={`inline-flex items-center gap-1.5 font-bold text-xs ${
                        isDanger
                          ? "text-[#B91C1C]"
                          : isWarning
                          ? "text-[#B45309]"
                          : "text-[#15803D]"
                      }`}
                    >
                      {isDanger ? (
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : isWarning ? (
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{entry.riskTitle}</span>
                    </div>

                    <div className="text-xs text-[#475569] pt-1">
                      {entry.keyFindings.length > 0 ? (
                        <span className="line-clamp-2">
                          Temuan: {entry.keyFindings.map((f) => f.title).join(", ")}
                        </span>
                      ) : (
                        <span className="text-[#15803D]">
                          Pemeriksaan bersih tanpa tanda bahaya
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#ECE9DF]">
                    <button
                      type="button"
                      onClick={() => setSelectedEntry(entry)}
                      className="px-3 py-1.5 rounded-md border border-[#D4D0C3] text-[#0E4A4B] text-xs font-bold hover:bg-[#E6F3F3] cursor-pointer"
                    >
                      Lihat Rincian
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteHistoryItem(entry.id)}
                      className="p-1.5 rounded-md text-[#94A3B8] hover:text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
                      aria-label="Hapus riwayat"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Kondisi Riwayat Kosong */
        <div className="rounded-xl p-8 border border-dashed border-[#D4D0C3] bg-white/50 text-center space-y-3">
          <div className="w-11 h-11 rounded-full bg-white border border-[#D4D0C3] text-[#64748B] flex items-center justify-center mx-auto">
            <FileQuestion className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-bold text-base text-[#0F172A]">
            Belum ada riwayat pengecekan untuk akun ini
          </h3>
          <p className="text-xs text-[#64748B] max-w-sm mx-auto leading-relaxed">
            Catatan analisis dari fitur Cek Cepat akan tersimpan di sini secara pribadi untuk akun <strong>{user.name}</strong>.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onGoToChecker}
              className="px-4 py-2.5 rounded-lg bg-[#0E4A4B] text-white text-xs font-bold hover:bg-[#0A3738] inline-flex items-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mulai Cek Cepat Sekarang</span>
            </button>
          </div>
        </div>
      )}

      {/* Modal Detail Ringkasan Riwayat */}
      <HistoryDetailModal
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
        onDelete={(id) => deleteHistoryItem(id)}
      />
    </div>
  );
};
