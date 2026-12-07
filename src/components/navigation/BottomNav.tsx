import React from "react";
import {
  NavigationTab,
  LOGGED_IN_NAV_ITEMS,
  PUBLIC_NAV_ITEMS,
} from "@/types/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  Home,
  ShieldCheck,
  BookOpen,
  LifeBuoy,
  FileText,
  UserCheck,
  LogIn,
} from "lucide-react";

interface BottomNavProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const { isAuthenticated, requireLogin } = useAuth();

  const showPublicNav = requireLogin && !isAuthenticated;
  const navItems = showPublicNav ? PUBLIC_NAV_ITEMS : LOGGED_IN_NAV_ITEMS;

  const getTabIcon = (id: NavigationTab, isActive: boolean) => {
    const iconClass = "w-5 h-5 transition-transform";
    switch (id) {
      case "landing":
        return <Home className={iconClass} aria-hidden="true" />;
      case "quick-checker":
        return <ShieldCheck className={iconClass} aria-hidden="true" />;
      case "modus-dictionary":
        return <BookOpen className={iconClass} aria-hidden="true" />;
      case "emergency-help":
        return <LifeBuoy className={iconClass} aria-hidden="true" />;
      case "articles":
        return <FileText className={iconClass} aria-hidden="true" />;
      case "history":
        return <UserCheck className={iconClass} aria-hidden="true" />;
      case "auth":
        return <LogIn className={iconClass} aria-hidden="true" />;
    }
  };

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF9F5] border-t border-[#E2DFD2] px-2 py-1 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]"
      role="tablist"
      aria-label="Navigasi Bawah Layar HP"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const isSpecial = item.isSpecial;

          let colorClass = "text-[#64748B] hover:text-[#0F172A]";
          let indicatorClass = "bg-transparent";

          if (isActive) {
            if (isSpecial) {
              colorClass = "text-[#C2410C] font-bold";
              indicatorClass = "bg-[#C2410C]";
            } else {
              colorClass = "text-[#0E4A4B] font-bold";
              indicatorClass = "bg-[#0E4A4B]";
            }
          } else if (isSpecial) {
            colorClass = "text-[#EA580C] font-semibold";
          }

          return (
            <button
              key={item.id}
              role="tab"
              id={`mob-tab-${item.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${item.id}`}
              onClick={() => onSelectTab(item.id)}
              className={`flex-1 flex flex-col items-center justify-center min-h-[50px] py-1 px-1 transition-colors relative cursor-pointer ${colorClass}`}
              aria-label={item.label}
            >
              {/* Indikator aktif di bagian atas tombol */}
              <span
                className={`absolute top-0 h-[3px] rounded-full transition-all duration-200 ${
                  isActive ? "w-8 opacity-100" : "w-2 opacity-0"
                } ${indicatorClass}`}
                aria-hidden="true"
              />

              <div
                className={`p-1 rounded-lg transition-transform duration-150 ${
                  isActive ? "scale-110" : "active:scale-95"
                }`}
              >
                {getTabIcon(item.id, isActive)}
              </div>

              <span className="text-[11px] leading-tight mt-0.5 truncate max-w-full">
                {item.shortLabel || item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
