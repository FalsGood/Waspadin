export type NavigationTab =
  | "landing"
  | "quick-checker"
  | "modus-dictionary"
  | "emergency-help"
  | "articles"
  | "history"
  | "auth";

export interface NavItem {
  id: NavigationTab;
  label: string;
  shortLabel?: string;
  isSpecial?: boolean;
  requiresAuth?: boolean;
  badge?: string;
}

// Navigasi saat pengguna sudah masuk (Logged In)
export const LOGGED_IN_NAV_ITEMS: NavItem[] = [
  {
    id: "quick-checker",
    label: "Cek Cepat",
    shortLabel: "Cek",
    requiresAuth: true,
  },
  {
    id: "modus-dictionary",
    label: "Kamus Modus",
    shortLabel: "Kamus",
    requiresAuth: true,
  },
  {
    id: "emergency-help",
    label: "Terlanjur Gimana?",
    shortLabel: "Bantuan",
    isSpecial: true,
    requiresAuth: false,
  },
  {
    id: "articles",
    label: "Artikel",
    shortLabel: "Artikel",
    requiresAuth: false,
  },
  {
    id: "history",
    label: "Riwayat",
    shortLabel: "Riwayat",
    requiresAuth: true,
  },
];

// Navigasi saat pengunjung belum login
// Urutan: Artikel, Terlanjur Gimana? (oranye), Masuk/Daftar
export const PUBLIC_NAV_ITEMS: NavItem[] = [
  {
    id: "articles",
    label: "Artikel",
    shortLabel: "Artikel",
    requiresAuth: false,
  },
  {
    id: "emergency-help",
    label: "Terlanjur Gimana?",
    shortLabel: "Bantuan",
    isSpecial: true,
    requiresAuth: false,
  },
  {
    id: "auth",
    label: "Masuk / Daftar",
    shortLabel: "Masuk",
    requiresAuth: false,
  },
];
