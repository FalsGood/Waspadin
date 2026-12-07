import type { NavigationTab } from "@/types/navigation";

/**
 * Konfigurasi Utama Autentikasi Waspadin
 *
 * Nilai `REQUIRE_LOGIN`:
 * - `true`  : Mode Wajib Login aktif. Hanya halaman di PUBLIC_ROUTES yang
 *             terbuka bebas tanpa login. Halaman lain membutuhkan akun.
 * - `false` : Mode Tamu Bebas aktif seperti sebelumnya (tanpa paksaan login).
 *
 * Untuk menambah atau menghapus halaman publik, cukup ubah PUBLIC_ROUTES
 * di bawah. Tidak perlu mengubah file lain.
 */
export const REQUIRE_LOGIN = true;

/**
 * Daftar satu-satunya sumber kebenaran untuk halaman yang terbuka tanpa login.
 * Urutan tidak memengaruhi logika; hanya kontennya yang penting.
 */
export const PUBLIC_ROUTES: NavigationTab[] = [
  "landing",
  "auth",
  "emergency-help",
  "articles",
];
