"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { HistoryEntry, UserProfile } from "@/types/history";
import { AnalysisResult } from "@/utils/checkerEngine";
import { NavigationTab } from "@/types/navigation";
import { REQUIRE_LOGIN } from "@/config/auth";

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // Hash simulasi (tidak menyimpan plaintext di kode peramban)
  isEmailVerified: boolean;
  authProvider: "google" | "email";
  verificationCode?: string;
  resetCode?: string;
}

interface AuthContextType {
  user: UserProfile;
  history: HistoryEntry[];
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  googleConfigured: boolean;
  oauthError: string | null;
  clearOAuthError: () => void;
  requireLogin: boolean;
  redirectTargetTab: NavigationTab | null;
  setRedirectTargetTab: (tab: NavigationTab | null) => void;
  loginWithGoogle: (targetTab?: NavigationTab) => { started: boolean; error?: string };
  loginWithEmail: (email: string, passwordPlain: string) => { success: boolean; error?: string };
  registerWithEmail: (
    name: string,
    email: string,
    passwordPlain: string
  ) => { success: boolean; verificationPending?: boolean; verificationCode?: string; error?: string };
  verifyEmailCode: (email: string, code: string) => { success: boolean; error?: string };
  requestPasswordReset: (email: string) => { success: boolean; message: string; resetCode?: string };
  resetPasswordWithCode: (email: string, code: string, newPassword: string) => { success: boolean; error?: string };
  logout: () => void;
  deleteAccount: () => void;
  addHistoryFromAnalysis: (result: AnalysisResult) => void;
  deleteHistoryItem: (id: string) => void;
  clearAllHistory: () => void;
}

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  not_configured:
    "Login Google belum dikonfigurasi di server. Isi GOOGLE_CLIENT_ID dan GOOGLE_CLIENT_SECRET di berkas .env.local terlebih dahulu.",
  cancelled: "Login Google dibatalkan. Silakan coba lagi atau masuk dengan email.",
  invalid_state:
    "Sesi keamanan OAuth tidak valid atau kedaluwarsa. Silakan ulangi masuk dengan Google.",
  token_exchange_failed:
    "Gagal menukar kode autentikasi dengan server Google. Periksa konfigurasi Client ID, Client Secret, dan Redirect URI.",
  userinfo_failed: "Gagal mengambil profil akun dari Google.",
  userinfo_incomplete: "Akun Google tidak memberikan data email yang valid.",
  network_error: "Terjadi gangguan jaringan saat menghubungi server Google.",
};

const GUEST_USER: UserProfile = {
  id: "guest-user",
  name: "Tamu Waspadin",
  email: "",
  isGuest: true,
  authProvider: "guest",
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_CURRENT_USER = "waspadin_auth_current_user_v2";
const STORAGE_KEY_ACCOUNTS = "waspadin_auth_accounts_v2";
const STORAGE_KEY_ALL_HISTORIES = "waspadin_histories_by_user_v2";
const STORAGE_KEY_FAILED_ATTEMPTS = "waspadin_auth_failed_attempts";

// Helper enkripsi/hash sederhana lokal untuk simulasi keamanan kata sandi
function simpleHash(pwd: string): string {
  let hash = 0;
  for (let i = 0; i < pwd.length; i++) {
    hash = (hash << 5) - hash + pwd.charCodeAt(i);
    hash |= 0;
  }
  return `hash_${Math.abs(hash)}_${pwd.length}`;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<UserProfile>(GUEST_USER);
  const [accounts, setAccounts] = useState<StoredAccount[]>([]);
  const [allHistories, setAllHistories] =
    useState<Record<string, HistoryEntry[]>>({});
  const [redirectTargetTab, setRedirectTargetTab] =
    useState<NavigationTab | null>(null);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const [googleConfigured, setGoogleConfigured] = useState<boolean>(true);
  const [oauthError, setOAuthError] = useState<string | null>(null);

  const clearOAuthError = () => setOAuthError(null);

  // Muat status autentikasi lokal & verifikasi sesi Google asli dari server
  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      let localCurrentUser: UserProfile | null = null;

      try {
        // 1. Muat Akun Terdaftar
        const savedAccounts = localStorage.getItem(STORAGE_KEY_ACCOUNTS);
        if (savedAccounts && isMounted) {
          setAccounts(JSON.parse(savedAccounts));
        }

        // 2. Muat Riwayat Per Pengguna
        const savedHistories = localStorage.getItem(STORAGE_KEY_ALL_HISTORIES);
        if (savedHistories && isMounted) {
          setAllHistories(JSON.parse(savedHistories));
        }

        // 3. Muat Pengguna Aktif lokal (hanya email auth yang bertahan tanpa server cookie)
        const savedCurrentUser = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
        if (savedCurrentUser) {
          localCurrentUser = JSON.parse(savedCurrentUser) as UserProfile;
          if (localCurrentUser.authProvider === "email" && isMounted) {
            setUser(localCurrentUser);
          }
        }
      } catch {
        // Fail-safe jika localStorage tidak tersedia
      }

      // 4. Cek pesan error OAuth dari query URL bila ada
      try {
        const params = new URLSearchParams(window.location.search);
        const errCode = params.get("auth_error");
        if (errCode && isMounted) {
          setOAuthError(
            OAUTH_ERROR_MESSAGES[errCode] ||
              "Gagal menyelesaikan login dengan Google. Silakan coba lagi."
          );
        }
      } catch {
        // Ignore URL parsing issues
      }

      // 5. Verifikasi cookie sesi Google resmi ke API server
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        if (res.ok && isMounted) {
          const data = (await res.json()) as {
            user: UserProfile | null;
            googleConfigured?: boolean;
          };
          setGoogleConfigured(Boolean(data.googleConfigured));

          if (data.user && !data.user.isGuest) {
            setUser(data.user);
          } else if (localCurrentUser?.authProvider === "google") {
            // Hapus sisa sesi dummy/kadaluarsa jika cookie server tidak valid
            setUser(GUEST_USER);
            try {
              localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
            } catch {
              // Fail-safe
            }
          }
        }
      } catch {
        // Jika offline/API tidak terjangkau, pertahankan sesi email lokal saja
      }

      if (isMounted) {
        setIsInitialized(true);
        setIsAuthLoading(false);
      }
    };

    initAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  // Simpan akun dan riwayat saat ada perubahan
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(accounts));
      localStorage.setItem(STORAGE_KEY_ALL_HISTORIES, JSON.stringify(allHistories));
    } catch {
      // Storage quota limit fallback
    }
  }, [accounts, allHistories, isInitialized]);

  // Simpan pengguna aktif
  useEffect(() => {
    if (!isInitialized) return;
    try {
      if (user.isGuest) {
        localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
      } else {
        localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(user));
      }
    } catch {
      // Fail-safe
    }
  }, [user, isInitialized]);

  // Pemeriksaan rate-limiting percobaan login gagal (Mencegah Brute-force)
  const checkRateLimit = (): boolean => {
    try {
      const recordStr = localStorage.getItem(STORAGE_KEY_FAILED_ATTEMPTS);
      if (recordStr) {
        const record = JSON.parse(recordStr);
        const now = Date.now();
        // Kunci selama 30 detik jika gagal >= 5 kali
        if (record.count >= 5 && now - record.lastAttempt < 30000) {
          return false;
        }
        if (now - record.lastAttempt >= 30000) {
          localStorage.removeItem(STORAGE_KEY_FAILED_ATTEMPTS);
        }
      }
    } catch {
      // Fail-safe
    }
    return true;
  };

  const recordFailedAttempt = () => {
    try {
      const recordStr = localStorage.getItem(STORAGE_KEY_FAILED_ATTEMPTS);
      let count = 1;
      if (recordStr) {
        const record = JSON.parse(recordStr);
        count = record.count + 1;
      }
      localStorage.setItem(
        STORAGE_KEY_FAILED_ATTEMPTS,
        JSON.stringify({ count, lastAttempt: Date.now() })
      );
    } catch {
      // Fail-safe
    }
  };

  const clearFailedAttempts = () => {
    try {
      localStorage.removeItem(STORAGE_KEY_FAILED_ATTEMPTS);
    } catch {
      // Fail-safe
    }
  };

  // 1. Masuk dengan Google OAuth 2.0 asli (redirect ke server Google)
  const loginWithGoogle = (
    targetTab?: NavigationTab
  ): { started: boolean; error?: string } => {
    clearFailedAttempts();
    setOAuthError(null);

    if (!googleConfigured) {
      const msg = OAUTH_ERROR_MESSAGES.not_configured;
      setOAuthError(msg);
      return { started: false, error: msg };
    }

    const nextTab = targetTab || redirectTargetTab || "quick-checker";
    window.location.href = `/api/auth/google?next=${encodeURIComponent(nextTab)}`;
    return { started: true };
  };

  // 2. Masuk dengan Email & Kata Sandi
  const loginWithEmail = (
    email: string,
    passwordPlain: string
  ): { success: boolean; error?: string } => {
    if (!checkRateLimit()) {
      return {
        success: false,
        error:
          "Terlalu banyak percobaan gagal. Demi keamanan, silakan tunggu 30 detik sebelum mencoba kembali.",
      };
    }

    const cleanEmail = email.toLowerCase().trim();
    const pwdHash = simpleHash(passwordPlain);

    // Cari akun yang cocok
    const matchedAccount = accounts.find(
      (acc) =>
        acc.email.toLowerCase() === cleanEmail &&
        acc.passwordHash === pwdHash
    );

    // Pesan error umum: tidak membocorkan apakah email terdaftar
    if (!matchedAccount) {
      recordFailedAttempt();
      return {
        success: false,
        error: "Email atau kata sandi tidak sesuai. Silakan periksa kembali.",
      };
    }

    if (!matchedAccount.isEmailVerified) {
      return {
        success: false,
        error: "Alamat email belum diverifikasi. Silakan masukkan kode verifikasi email.",
      };
    }

    clearFailedAttempts();
    const loggedInUser: UserProfile = {
      id: matchedAccount.id,
      name: matchedAccount.name,
      email: matchedAccount.email,
      isGuest: false,
      isEmailVerified: true,
      authProvider: matchedAccount.authProvider,
    };

    setUser(loggedInUser);
    return { success: true };
  };

  // 3. Pendaftaran Akun dengan Email
  const registerWithEmail = (
    name: string,
    email: string,
    passwordPlain: string
  ): { success: boolean; verificationPending?: boolean; verificationCode?: string; error?: string } => {
    const cleanEmail = email.toLowerCase().trim();
    const cleanName = name.trim();

    if (!cleanName) {
      return { success: false, error: "Nama lengkap wajib diisi." };
    }

    // Validasi format email dasar
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return { success: false, error: "Format alamat email tidak valid." };
    }

    // Aturan kata sandi yang jelas: minimal 8 karakter, huruf dan angka
    if (passwordPlain.length < 8) {
      return {
        success: false,
        error: "Kata sandi harus terdiri dari minimal 8 karakter.",
      };
    }
    const hasLetter = /[a-zA-Z]/.test(passwordPlain);
    const hasNumber = /[0-9]/.test(passwordPlain);
    if (!hasLetter || !hasNumber) {
      return {
        success: false,
        error: "Kata sandi harus mengombinasikan huruf dan angka.",
      };
    }

    // Cek duplikasi email
    const isExisting = accounts.some(
      (a) => a.email.toLowerCase() === cleanEmail
    );
    if (isExisting) {
      // Untuk pendaftaran, beritahu bahwa email sudah digunakan
      return {
        success: false,
        error: "Alamat email ini sudah terdaftar. Silakan pilih tab Masuk.",
      };
    }

    // Generate kode verifikasi 6-digit acak
    const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();

    // Buat akun baru dengan status verifikasi pending
    const newUserId = `user-${Date.now()}`;
    const newAccount: StoredAccount = {
      id: newUserId,
      name: cleanName,
      email: cleanEmail,
      passwordHash: simpleHash(passwordPlain),
      isEmailVerified: false,
      authProvider: "email",
      verificationCode: generatedCode,
    };

    setAccounts((prev) => [...prev, newAccount]);

    return {
      success: true,
      verificationPending: true,
      verificationCode: generatedCode,
    };
  };

  // 4. Verifikasi Kode Email 6 Digit
  const verifyEmailCode = (
    email: string,
    code: string
  ): { success: boolean; error?: string } => {
    const cleanEmail = email.toLowerCase().trim();
    const cleanCode = code.trim();

    const targetAccount = accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);
    if (!targetAccount) {
      return { success: false, error: "Akun email tidak ditemukan." };
    }

    if (targetAccount.verificationCode !== cleanCode) {
      return {
        success: false,
        error: "Kode verifikasi salah atau telah kadaluwarsa.",
      };
    }

    let updatedUser: UserProfile | null = null;

    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.email.toLowerCase() === cleanEmail) {
          const verified: StoredAccount = { ...acc, isEmailVerified: true, verificationCode: undefined };
          updatedUser = {
            id: verified.id,
            name: verified.name,
            email: verified.email,
            isGuest: false,
            isEmailVerified: true,
            authProvider: "email",
          };
          return verified;
        }
        return acc;
      })
    );

    if (updatedUser) {
      setUser(updatedUser);
      return { success: true };
    }

    return { success: false, error: "Gagal memverifikasi akun." };
  };

  // 5. Fitur Lupa Kata Sandi (Pesan Netral)
  const requestPasswordReset = (
    email: string
  ): { success: boolean; message: string; resetCode?: string } => {
    const cleanEmail = email.toLowerCase().trim();
    const generatedResetCode = Math.floor(100000 + Math.random() * 900000).toString();

    // Simpan kode reset jika akun terdaftar tanpa membocorkan eksistensi
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.email.toLowerCase() === cleanEmail) {
          return { ...acc, resetCode: generatedResetCode };
        }
        return acc;
      })
    );

    return {
      success: true,
      message:
        "Jika alamat email terdaftar dalam sistem, tautan dan kode pemulihan kata sandi telah dikirimkan ke kotak masukmu.",
      resetCode: generatedResetCode,
    };
  };

  const resetPasswordWithCode = (
    email: string,
    code: string,
    newPassword: string
  ): { success: boolean; error?: string } => {
    const cleanEmail = email.toLowerCase().trim();
    const targetAccount = accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);

    if (!targetAccount || targetAccount.resetCode !== code.trim()) {
      return {
        success: false,
        error: "Kode verifikasi pemulihan salah atau telah kadaluwarsa.",
      };
    }

    if (newPassword.length < 8 || !/[a-zA-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      return {
        success: false,
        error: "Kata sandi baru harus minimal 8 karakter dan mengombinasikan huruf serta angka.",
      };
    }

    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.email.toLowerCase() === cleanEmail) {
          return {
            ...acc,
            passwordHash: simpleHash(newPassword),
            resetCode: undefined,
          };
        }
        return acc;
      })
    );

    return { success: true };
  };

  // 6. Keluar Akun (hapus state lokal & cookie sesi Google di server)
  const logout = () => {
    if (user.authProvider === "google") {
      fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    }
    setUser(GUEST_USER);
  };

  // 7. Hapus Akun Pengguna
  const deleteAccount = () => {
    if (user.isGuest) return;
    const currentId = user.id;

    if (user.authProvider === "google") {
      fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    }

    // Hapus akun dari daftar
    setAccounts((prev) => prev.filter((a) => a.id !== currentId));

    // Hapus seluruh riwayat milik akun ini
    setAllHistories((prev) => {
      const updated = { ...prev };
      delete updated[currentId];
      return updated;
    });

    setUser(GUEST_USER);
  };

  // 8. Tambah Riwayat (Terkunci Sesuai ID Pengguna Aktif)
  const addHistoryFromAnalysis = (result: AnalysisResult) => {
    if (!result.findings.length && result.score === 0) return;

    const now = new Date();
    const formattedDate = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);

    const activeUserId = user.id;

    const newEntry: HistoryEntry = {
      id: `hist-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      userId: activeUserId,
      timestamp: now.toISOString(),
      formattedDate: `${formattedDate} WIB`,
      category: result.category,
      riskLevel: result.riskLevel,
      riskTitle: result.riskTitle,
      score: result.score,
      keyFindings: result.findings.map((f) => ({
        title: f.title,
        severity: f.severity,
        reason: f.reason,
      })),
      detectedUrlsCount: result.detectedUrls.length,
    };

    setAllHistories((prev) => {
      const userList = prev[activeUserId] || [];
      return {
        ...prev,
        [activeUserId]: [newEntry, ...userList],
      };
    });
  };

  // 9. Hapus Riwayat Spesifik
  const deleteHistoryItem = (id: string) => {
    const activeUserId = user.id;
    setAllHistories((prev) => {
      const userList = prev[activeUserId] || [];
      return {
        ...prev,
        [activeUserId]: userList.filter((item) => item.id !== id),
      };
    });
  };

  // 10. Hapus Seluruh Riwayat Akun Aktif
  const clearAllHistory = () => {
    const activeUserId = user.id;
    setAllHistories((prev) => ({
      ...prev,
      [activeUserId]: [],
    }));
  };

  // Riwayat yang diekspos HANYA milik pengguna aktif (Isolasi Data Mutlak)
  const currentHistory = allHistories[user.id] || [];

  return (
    <AuthContext.Provider
      value={{
        user,
        history: currentHistory,
        isAuthenticated: !user.isGuest,
        isAuthLoading,
        googleConfigured,
        oauthError,
        clearOAuthError,
        requireLogin: REQUIRE_LOGIN,
        redirectTargetTab,
        setRedirectTargetTab,
        loginWithGoogle,
        loginWithEmail,
        registerWithEmail,
        verifyEmailCode,
        requestPasswordReset,
        resetPasswordWithCode,
        logout,
        deleteAccount,
        addHistoryFromAnalysis,
        deleteHistoryItem,
        clearAllHistory,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }
  return context;
};
