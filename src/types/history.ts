export interface HistoryEntry {
  id: string;
  userId: string; // Pengikat ketat kepemilikan data: riwayat terisolasi per akun
  timestamp: string; // ISO string
  formattedDate: string; // Misal "26 Nov 2026, 07:00 WIB"
  category: "loker" | "bantuan";
  riskLevel: "safe" | "warning" | "danger";
  riskTitle: string;
  score: number;
  keyFindings: {
    title: string;
    severity: "warning" | "danger";
    reason: string;
  }[];
  detectedUrlsCount: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  isGuest: boolean;
  isEmailVerified?: boolean;
  authProvider: "google" | "email" | "guest";
}
