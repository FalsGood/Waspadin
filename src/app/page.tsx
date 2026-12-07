"use client";

import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { Header } from "@/components/navigation/Header";
import { BottomNav } from "@/components/navigation/BottomNav";
import { NavigationTab } from "@/types/navigation";
import { PUBLIC_ROUTES } from "@/config/auth";
import { LandingView } from "@/components/landing/LandingView";
import { AuthView } from "@/components/auth/AuthView";
import { QuickChecker } from "@/components/checker/QuickChecker";
import { ModusDictionary } from "@/components/modus/ModusDictionary";
import { EmergencyGuide } from "@/components/emergency/EmergencyGuide";
import { CuratedArticles } from "@/components/articles/CuratedArticles";
import { HistoryView } from "@/components/history/HistoryView";
import { Mascot } from "@/components/common/Mascot";
import { SplashLoader } from "@/components/common/SplashLoader";

function MainContent() {
  const {
    isAuthenticated,
    isAuthLoading,
    requireLogin,
    redirectTargetTab,
    setRedirectTargetTab,
  } = useAuth();

  // Tab awal: jika wajib login dan belum masuk, buka "landing"
  const [activeTab, setActiveTab] = useState<NavigationTab>("landing");
  const [blockedTargetName, setBlockedTargetName] = useState<string>("");

  // Sesuaikan tab awal & tangani redirect balik dari Google OAuth
  useEffect(() => {
    if (isAuthLoading) return;

    const params = new URLSearchParams(window.location.search);
    const authError = params.get("auth_error");
    const requestedTab = params.get("tab") as NavigationTab | null;

    if (authError || requestedTab) {
      window.history.replaceState({}, "", window.location.pathname);
    }

    if (authError) {
      setActiveTab("auth");
      return;
    }

    if (requestedTab) {
      const canAccess =
        !requireLogin || isAuthenticated || PUBLIC_ROUTES.includes(requestedTab);
      if (canAccess) {
        setActiveTab(requestedTab);
        return;
      }
    }

    if (requireLogin && !isAuthenticated) {
      if (!PUBLIC_ROUTES.includes(activeTab)) {
        setActiveTab("landing");
      }
    } else if (activeTab === "landing") {
      setActiveTab("quick-checker");
    }
  }, [isAuthenticated, requireLogin, isAuthLoading]);

  // Handler navigasi dengan pencegat Wajib Login
  const handleSelectTab = (tab: NavigationTab) => {
    setBlockedTargetName("");

    // Pengecualian resmi: gunakan PUBLIC_ROUTES sebagai satu-satunya sumber
    const isPublicAllowed = PUBLIC_ROUTES.includes(tab);

    if (requireLogin && !isAuthenticated && !isPublicAllowed) {
      // Catat tujuan awal dan arahkan ke Masuk / Daftar
      setRedirectTargetTab(tab);

      const tabNames: Record<string, string> = {
        "quick-checker": "Cek Cepat",
        "modus-dictionary": "Kamus Modus",
        history: "Riwayat Analisis",
      };

      setBlockedTargetName(tabNames[tab] || "halaman tersebut");
      setActiveTab("auth");
      return;
    }

    setActiveTab(tab);
  };

  const handleStartCheckFromLanding = () => {
    if (requireLogin && !isAuthenticated) {
      setRedirectTargetTab("quick-checker");
      setBlockedTargetName("Cek Cepat");
      setActiveTab("auth");
    } else {
      setActiveTab("quick-checker");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#0F172A]">
      {/* Layar loading maskot pembuka saat web pertama dibuka */}
      <SplashLoader />

      {/* Header navigasi atas (Desktop & Mobile) */}
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

      {/* Konten Utama */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 pb-24 md:pb-14">
        {/* Panel 0: Halaman Awal Publik (Landing Page) */}
        {activeTab === "landing" && (
          <div role="tabpanel" id="panel-landing" aria-labelledby="tab-landing" className="animate-panel-enter">
            <LandingView
              onStartCheck={handleStartCheckFromLanding}
              onGoToEmergency={() => handleSelectTab("emergency-help")}
              onGoToAuth={() => handleSelectTab("auth")}
              onGoToArticles={() => handleSelectTab("articles")}
            />
          </div>
        )}

        {/* Panel Auth: Halaman Masuk / Daftar */}
        {activeTab === "auth" && (
          <div role="tabpanel" id="panel-auth" aria-labelledby="tab-auth" className="animate-panel-enter">
            <AuthView
              targetTabName={blockedTargetName}
              onSuccess={(destination) => {
                setBlockedTargetName("");
                setActiveTab(destination);
              }}
            />
          </div>
        )}

        {/* Panel 1: Cek Cepat (Hanya setelah login jika REQUIRE_LOGIN aktif) */}
        {activeTab === "quick-checker" && (
          <div
            role="tabpanel"
            id="panel-quick-checker"
            aria-labelledby="tab-quick-checker"
            className="animate-panel-enter"
          >
            <QuickChecker
              onGoToEmergency={() => handleSelectTab("emergency-help")}
              onGoToHistory={() => handleSelectTab("history")}
            />
          </div>
        )}

        {/* Panel 2: Kamus Modus (Hanya setelah login jika REQUIRE_LOGIN aktif) */}
        {activeTab === "modus-dictionary" && (
          <div
            role="tabpanel"
            id="panel-modus-dictionary"
            aria-labelledby="tab-modus-dictionary"
            className="animate-panel-enter"
          >
            <ModusDictionary />
          </div>
        )}

        {/* Panel 3: Terlanjur Gimana? (Pengecualian: Tetap terbuka tanpa login) */}
        {activeTab === "emergency-help" && (
          <div
            role="tabpanel"
            id="panel-emergency-help"
            aria-labelledby="tab-emergency-help"
            className="animate-panel-enter"
          >
            <EmergencyGuide />
          </div>
        )}

        {/* Panel 4: Artikel Edukasi (Publik - terbuka tanpa login) */}
        {activeTab === "articles" && (
          <div
            role="tabpanel"
            id="panel-articles"
            aria-labelledby="tab-articles"
            className="animate-panel-enter"
          >
            <CuratedArticles onGoToAuth={() => handleSelectTab("auth")} />
          </div>
        )}

        {/* Panel 5: Riwayat Analisis Terisolasi (Hanya setelah login jika REQUIRE_LOGIN aktif) */}
        {activeTab === "history" && (
          <div
            role="tabpanel"
            id="panel-history"
            aria-labelledby="tab-history"
            className="animate-panel-enter"
          >
            <HistoryView onGoToChecker={() => handleSelectTab("quick-checker")} />
          </div>
        )}
      </main>

      {/* Footer sederhana */}
      <footer className="border-t border-[#E2DFD2] py-6 px-4 text-center text-xs text-[#64748B] hidden md:block">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Mascot size={32} />
            <span className="font-bold text-[#0E4A4B]">Waspadin</span>
            <span>(Platform Pencegahan Penipuan Digital)</span>
          </div>
          <p>
            Dibuat untuk melindungi pelajar dan pencari kerja di Indonesia. Hasil analisis bukan jaminan mutlak; selalu verifikasi ke kanal resmi.
          </p>
        </div>
      </footer>

      {/* Bottom Nav khusus HP */}
      <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}

export default function HomePage() {
  return (
    <AuthProvider>
      <MainContent />
    </AuthProvider>
  );
}
