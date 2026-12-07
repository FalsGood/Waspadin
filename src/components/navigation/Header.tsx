import React from "react";
import { Mascot } from "@/components/common/Mascot";
import { UserAvatar } from "@/components/common/UserAvatar";
import {
  NavigationTab,
  LOGGED_IN_NAV_ITEMS,
  PUBLIC_NAV_ITEMS,
} from "@/types/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  ShieldCheck,
  AlertCircle,
  LogOut,
  LogIn,
  LifeBuoy,
  User,
} from "lucide-react";

interface HeaderProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onSelectTab }) => {
  const { user, isAuthenticated, requireLogin, logout } = useAuth();

  // Tentukan apakah user dianggap butuh navigasi publik
  const showPublicHeader = requireLogin && !isAuthenticated;
  const navItems = showPublicHeader ? PUBLIC_NAV_ITEMS : LOGGED_IN_NAV_ITEMS;

  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F5]/95 backdrop-blur-sm border-b border-[#E2DFD2] px-4 sm:px-6 py-3 transition-colors">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Brand identity & Mascot */}
        <button
          type="button"
          onClick={() => onSelectTab(showPublicHeader ? "landing" : "quick-checker")}
          className="flex items-center gap-3 text-left focus-visible:ring-2 focus-visible:ring-[#0E4A4B] rounded-lg p-1 -m-1 transition-opacity hover:opacity-90 cursor-pointer"
          aria-label="Kembali ke beranda Waspadin"
        >
          <Mascot size={48} className="flex-shrink-0" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#0E4A4B]">
                Waspadin
              </span>
            </div>
            <p className="text-[11px] text-[#475569] font-medium leading-tight">
              Cek dulu sebelum kirim data
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-1"
          role="tablist"
          aria-label="Navigasi Utama Waspadin"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const isSpecial = item.isSpecial;

            let buttonStyle =
              "text-[#475569] hover:text-[#0F172A] border-b-2 border-transparent hover:border-[#CBD5E1]";
            if (isActive) {
              buttonStyle = isSpecial
                ? "text-[#C2410C] border-b-2 border-[#C2410C] font-bold bg-[#FFF7ED]/70"
                : "text-[#0E4A4B] border-b-2 border-[#0E4A4B] font-bold";
            } else if (isSpecial) {
              buttonStyle =
                "text-[#C2410C] hover:bg-[#FFF7ED] border-b-2 border-transparent font-semibold";
            }

            return (
              <button
                key={item.id}
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectTab(item.id)}
                className={`px-3.5 py-2 rounded-t-lg text-sm transition-all duration-150 flex items-center gap-1.5 cursor-pointer active:scale-[0.98] ${buttonStyle}`}
              >
                {isSpecial && <AlertCircle className="w-4 h-4 text-inherit" aria-hidden="true" />}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Aksi Kanan: Tombol Keluar (jika login) atau Masuk/Daftar (jika publik) */}
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectTab("history")}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#D4D0C3] bg-white text-[#334155] hover:border-[#0E4A4B]/50 text-xs font-bold transition-colors cursor-pointer active:scale-[0.98]"
                title="Buka panel riwayat akun"
              >
                <UserAvatar
                  name={user.name}
                  avatarUrl={user.avatarUrl}
                  sizeClass="w-5 h-5"
                  pixelSize={20}
                  roundedClass="rounded-full"
                  textSizeClass="text-[10px]"
                />
                <span className="truncate max-w-[100px]">{user.name.split(" ")[0]}</span>
              </button>

              {/* Tombol Keluar tersedia di semua halaman setelah login */}
              <button
                type="button"
                onClick={() => {
                  logout();
                  onSelectTab("landing");
                }}
                className="px-3 py-1.5 rounded-lg border border-[#D4D0C3] text-[#B91C1C] hover:bg-[#FEE2E2] hover:border-[#FECACA] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer active:scale-[0.98]"
                aria-label="Keluar akun"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              {/* Tautan cepat ke Terlanjur Gimana di header publik */}
              <button
                type="button"
                onClick={() => onSelectTab("emergency-help")}
                className="sm:hidden px-2.5 py-1.5 rounded-lg border border-[#C2410C]/45 text-[#9A3412] hover:bg-[#C2410C] hover:text-white text-xs font-bold flex items-center gap-1 transition-colors active:scale-[0.98]"
              >
                <LifeBuoy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bantuan</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectTab("auth")}
                className="px-3.5 py-2 rounded-lg bg-[#0E4A4B] text-white text-xs sm:text-sm font-bold hover:bg-[#0A3738] transition-all active:scale-[0.98] flex items-center gap-1.5 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Masuk / Daftar</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
