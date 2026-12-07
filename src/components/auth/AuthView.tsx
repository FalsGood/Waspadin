import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { NavigationTab } from "@/types/navigation";
import {
  LogIn,
  UserPlus,
  Lock,
  Mail,
  User,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

interface AuthViewProps {
  onSuccess: (targetTab: NavigationTab) => void;
  targetTabName?: string;
}

export const AuthView: React.FC<AuthViewProps> = ({
  onSuccess,
  targetTabName,
}) => {
  const {
    loginWithGoogle,
    loginWithEmail,
    registerWithEmail,
    verifyEmailCode,
    requestPasswordReset,
    resetPasswordWithCode,
    redirectTargetTab,
    setRedirectTargetTab,
    googleConfigured,
    oauthError,
    clearOAuthError,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [subMode, setSubMode] = useState<"normal" | "verify_email" | "forgot_password" | "reset_password">("normal");
  const [isGoogleRedirecting, setIsGoogleRedirecting] = useState<boolean>(false);

  // Form states
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [verificationCode, setVerificationCode] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");

  // Feedback states
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successNotice, setSuccessNotice] = useState<string>("");

  const handleFinishLogin = () => {
    const destination = redirectTargetTab || "quick-checker";
    setRedirectTargetTab(null);
    onSuccess(destination);
  };

  // 1. Submit Masuk (Login)
  const handleSubmitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessNotice("");

    if (!email.trim() || !password) {
      setErrorMessage("Silakan isi alamat email dan kata sandi.");
      return;
    }

    const res = loginWithEmail(email, password);
    if (res.success) {
      handleFinishLogin();
    } else {
      setErrorMessage(res.error || "Gagal masuk. Silakan periksa kembali data Anda.");
    }
  };

  // 2. Submit Daftar Akun
  const handleSubmitRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessNotice("");

    if (password !== confirmPassword) {
      setErrorMessage("Konfirmasi kata sandi tidak cocok dengan kata sandi.");
      return;
    }

    const res = registerWithEmail(fullName, email, password);
    if (res.success) {
      if (res.verificationPending) {
        setSubMode("verify_email");
        const codeNotice = res.verificationCode
          ? ` Kode verifikasi Anda adalah: ${res.verificationCode}`
          : "";
        setSuccessNotice(
          `Pendaftaran berhasil! Kode verifikasi telah dikirimkan ke emailmu.${codeNotice}`
        );
      } else {
        handleFinishLogin();
      }
    } else {
      setErrorMessage(res.error || "Pendaftaran gagal.");
    }
  };

  // 3. Submit Verifikasi Kode Email
  const handleSubmitVerifyEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessNotice("");

    const res = verifyEmailCode(email, verificationCode);
    if (res.success) {
      handleFinishLogin();
    } else {
      setErrorMessage(res.error || "Kode verifikasi tidak sesuai.");
    }
  };

  // 4. Submit Permintaan Lupa Kata Sandi
  const handleSubmitForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessNotice("");

    if (!email.trim()) {
      setErrorMessage("Silakan masukkan alamat email akunmu.");
      return;
    }

    const res = requestPasswordReset(email);
    const codeNotice = res.resetCode ? ` Kode pemulihan Anda adalah: ${res.resetCode}` : "";
    setSuccessNotice(`${res.message}${codeNotice}`);
    setSubMode("reset_password");
  };

  // 5. Submit Reset Kata Sandi Baru
  const handleSubmitResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessNotice("");

    const res = resetPasswordWithCode(email, verificationCode, newPassword);
    if (res.success) {
      setSubMode("normal");
      setActiveTab("login");
      setSuccessNotice("Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru.");
    } else {
      setErrorMessage(res.error || "Gagal memperbarui kata sandi.");
    }
  };

  // 6. Masuk Asli dengan Google OAuth 2.0
  const handleGoogleLogin = () => {
    setErrorMessage("");
    setSuccessNotice("");
    clearOAuthError();

    const destination = redirectTargetTab || "quick-checker";
    const result = loginWithGoogle(destination);
    if (result.started) {
      setIsGoogleRedirecting(true);
    } else if (result.error) {
      setErrorMessage(result.error);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Pengingat Wajib Login jika dialihkan */}
      {targetTabName && (
        <div className="border-l-4 border-[#C2410C] bg-[#FFF7ED] px-4 py-3 rounded-r-lg text-xs sm:text-sm text-[#9A3412] flex items-center gap-2.5 animate-panel-enter">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-[#C2410C]" aria-hidden="true" />
          <span>
            Halaman <strong>{targetTabName}</strong> memerlukan akun terdaftar. Silakan masuk atau buat akun baru untuk melanjutkan.
          </span>
        </div>
      )}

      {/* Formulir Masuk / Daftar */}
      <div className="bg-white rounded-xl p-6 sm:p-8 border border-[#DEDAD0] space-y-6">
        {/* Tab Pemilih: Masuk vs Daftar */}
        {subMode === "normal" && (
          <div className="flex border-b border-[#CBD5E1]">
            <button
              type="button"
              onClick={() => {
                setActiveTab("login");
                setErrorMessage("");
                setSuccessNotice("");
              }}
              className={`flex-1 py-3 text-sm font-extrabold border-b-2 flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                activeTab === "login"
                  ? "border-[#0E4A4B] text-[#0E4A4B]"
                  : "border-transparent text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Masuk Akun</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("register");
                setErrorMessage("");
                setSuccessNotice("");
              }}
              className={`flex-1 py-3 text-sm font-extrabold border-b-2 flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                activeTab === "register"
                  ? "border-[#0E4A4B] text-[#0E4A4B]"
                  : "border-transparent text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>Daftar Baru</span>
            </button>
          </div>
        )}

        {/* Notifikasi Pesan Kesalahan */}
        {(errorMessage || oauthError) && (
          <div
            className="p-3.5 rounded-xl bg-[#FEE2E2] border border-[#FECACA] text-xs sm:text-sm text-[#B91C1C] flex items-start gap-2.5"
            role="alert"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span className="leading-relaxed">{errorMessage || oauthError}</span>
          </div>
        )}

        {/* Notifikasi Sukses */}
        {successNotice && (
          <div
            className="p-3.5 rounded-xl bg-[#DCFCE7] border border-[#BBF7D0] text-xs sm:text-sm text-[#15803D] flex items-start gap-2.5"
            role="status"
          >
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span className="leading-relaxed">{successNotice}</span>
          </div>
        )}

        {/* -------------------------------------------------------------
            TAMPILAN 1: FORMULIR NORMAL (MASUK / DAFTAR)
           ------------------------------------------------------------- */}
        {subMode === "normal" && (
          <div className="space-y-5">
            {/* Tombol Masuk dengan Google */}
            <button
              type="button"
              disabled={isGoogleRedirecting}
              onClick={handleGoogleLogin}
              className="w-full py-3 px-4 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] disabled:opacity-60 text-xs sm:text-sm font-bold text-[#0F172A] flex items-center justify-center gap-3 transition-colors cursor-pointer shadow-xs"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>
                {isGoogleRedirecting
                  ? "Mengalihkan ke Google..."
                  : "Lanjutkan dengan Akun Google"}
              </span>
            </button>

            {!googleConfigured && (
              <p className="text-[11px] text-[#B45309] text-center">
                Catatan pengembang: isi <code>GOOGLE_CLIENT_ID</code> dan{" "}
                <code>GOOGLE_CLIENT_SECRET</code> di berkas <code>.env.local</code> agar tombol Google aktif.
              </p>
            )}

            <div className="flex items-center gap-3">
              <span className="flex-1 border-t border-[#E2DFD2]" />
              <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                atau gunakan email
              </span>
              <span className="flex-1 border-t border-[#E2DFD2]" />
            </div>

            {/* FORM MASUK */}
            {activeTab === "login" ? (
              <form onSubmit={handleSubmitLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="login-email"
                    className="text-xs font-bold text-[#334155]"
                  >
                    Alamat Email:
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      id="login-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="text-xs font-bold text-[#334155]"
                    >
                      Kata Sandi:
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setSubMode("forgot_password");
                        setErrorMessage("");
                        setSuccessNotice("");
                      }}
                      className="text-xs font-semibold text-[#0E4A4B] hover:underline cursor-pointer"
                    >
                      Lupa kata sandi?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      id="login-password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan kata sandi"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-[#0E4A4B] text-white font-extrabold text-sm hover:bg-[#0A3738] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Masuk ke Waspadin</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            ) : (
              /* FORM PENDAFTARAN */
              <form onSubmit={handleSubmitRegister} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-fullname"
                    className="text-xs font-bold text-[#334155]"
                  >
                    Nama Lengkap:
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      id="reg-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nama lengkapmu"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-email"
                    className="text-xs font-bold text-[#334155]"
                  >
                    Alamat Email:
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-password"
                    className="text-xs font-bold text-[#334155]"
                  >
                    Kata Sandi:
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      id="reg-password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimal 8 karakter (huruf & angka)"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
                    />
                  </div>
                  <p className="text-[11px] text-[#64748B]">
                    Aturan kata sandi: minimal 8 karakter dan mengombinasikan huruf serta angka.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-confirm-password"
                    className="text-xs font-bold text-[#334155]"
                  >
                    Konfirmasi Kata Sandi:
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      id="reg-confirm-password"
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi kata sandi"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-[#0E4A4B] text-white font-extrabold text-sm hover:bg-[#0A3738] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Daftar Akun Baru</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        )}

        {/* -------------------------------------------------------------
            TAMPILAN 2: VERIFIKASI KODE EMAIL
           ------------------------------------------------------------- */}
        {subMode === "verify_email" && (
          <form onSubmit={handleSubmitVerifyEmail} className="space-y-4">
            <div className="space-y-1 text-center">
              <h3 className="text-base font-extrabold text-[#0F172A]">
                Verifikasi Alamat Email
              </h3>
              <p className="text-xs text-[#64748B]">
                Masukkan 6 digit kode yang kami kirimkan ke <strong>{email}</strong>.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="verify-code"
                className="text-xs font-bold text-[#334155]"
              >
                Kode Verifikasi:
              </label>
              <input
                id="verify-code"
                type="text"
                required
                maxLength={6}
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="6-digit kode"
                className="w-full text-center tracking-widest text-lg font-mono font-bold py-2.5 rounded-xl border border-[#CBD5E1] text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-[#0E4A4B] text-white font-extrabold text-sm hover:bg-[#0A3738] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Verifikasi & Masuk</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setSubMode("normal")}
              className="w-full text-xs text-[#64748B] hover:text-[#0F172A] text-center pt-2 cursor-pointer"
            >
              Kembali ke pendaftaran
            </button>
          </form>
        )}

        {/* -------------------------------------------------------------
            TAMPILAN 3: LUPA KATA SANDI
           ------------------------------------------------------------- */}
        {subMode === "forgot_password" && (
          <form onSubmit={handleSubmitForgotPassword} className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-[#0F172A]">
                Pemulihan Kata Sandi
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Masukkan alamat email yang terdaftar. Kami akan mengirimkan instruksi dan kode pemulihan kata sandi.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="forgot-email"
                className="text-xs font-bold text-[#334155]"
              >
                Alamat Email Akun:
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-[#0E4A4B] text-white font-extrabold text-sm hover:bg-[#0A3738] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Kirim Instruksi Pemulihan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setSubMode("normal")}
              className="w-full text-xs text-[#64748B] hover:text-[#0F172A] text-center pt-2 cursor-pointer"
            >
              Kembali ke halaman masuk
            </button>
          </form>
        )}

        {/* -------------------------------------------------------------
            TAMPILAN 4: RESET KATA SANDI DENGAN KODE
           ------------------------------------------------------------- */}
        {subMode === "reset_password" && (
          <form onSubmit={handleSubmitResetPassword} className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-[#0F172A]">
                Atur Ulang Kata Sandi
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Masukkan kode verifikasi pemulihan yang dikirimkan dan buat kata sandi baru.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reset-code"
                className="text-xs font-bold text-[#334155]"
              >
                Kode Verifikasi:
              </label>
              <input
                id="reset-code"
                type="text"
                required
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="6-digit kode"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="new-password"
                className="text-xs font-bold text-[#334155]"
              >
                Kata Sandi Baru:
              </label>
              <input
                id="new-password"
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimal 8 karakter (huruf & angka)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] focus:border-[#0E4A4B] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-[#0E4A4B] text-white font-extrabold text-sm hover:bg-[#0A3738] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Simpan Kata Sandi Baru</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setSubMode("normal")}
              className="w-full text-xs text-[#64748B] hover:text-[#0F172A] text-center pt-2 cursor-pointer"
            >
              Batal
            </button>
          </form>
        )}

        {/* Catatan Privasi Sesuai Aturan Ketat */}
        <div className="pt-4 border-t border-[#ECE9DF] flex items-start gap-2.5 text-xs text-[#475569]">
          <ShieldCheck className="w-4 h-4 text-[#0E4A4B] flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Privasi Akun:</strong> Data yang disimpan dalam sistem hanya nama, email, dan ringkasan riwayat analisis risiko. Kata sandi tidak dicatat di log mana pun.
          </span>
        </div>
      </div>
    </div>
  );
};
