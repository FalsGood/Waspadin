export interface ChecklistItem {
  id: string;
  category: "loker" | "bantuan";
  label: string;
  tip: string;
}

export const VERIFICATION_CHECKLIST: ChecklistItem[] = [
  // Kategori Lowongan Kerja
  {
    id: "job_email_domain",
    category: "loker",
    label: "Email pengirim menggunakan domain resmi perusahaan",
    tip: "Perusahaan resmi tidak menggunakan email gratisan seperti @gmail.com atau @yahoo.com untuk panggilan kerja formal.",
  },
  {
    id: "job_no_payment",
    category: "loker",
    label: "Tidak ada syarat pembelian tiket travel atau biaya apapun",
    tip: "Perusahaan dilarang membebankan biaya akomodasi atau psikotes kepada calon karyawan.",
  },
  {
    id: "job_official_portal",
    category: "loker",
    label: "Lowongan tercantum di website karir resmi perusahaan",
    tip: "Kunjungi langsung portal resmi perusahaan terkait, lalu cari menu 'Karir' atau 'Career'.",
  },
  {
    id: "job_realistic_interview",
    category: "loker",
    label: "Proses seleksi melalui tahapan logis (ada wawancara terstruktur)",
    tip: "Waspadai jika kamu langsung dinyatakan lolos tanpa pernah melamar atau tanpa wawancara mendalam.",
  },

  // Kategori Bantuan / Dana
  {
    id: "aid_gov_domain",
    category: "bantuan",
    label: "Situs informasi berakhiran domain .go.id resmi pemerintah",
    tip: "Seluruh program beasiswa dan bantuan negara disalurkan lewat situs resmi berekstensi .go.id.",
  },
  {
    id: "aid_no_otp_request",
    category: "bantuan",
    label: "Tidak ada permintaan kode OTP, PIN, atau nomor kartu debit",
    tip: "Lembaga penyalur dana tidak pernah meminta data rahasia perbankan untuk mentransfer bantuan.",
  },
  {
    id: "aid_transparent_criteria",
    category: "bantuan",
    label: "Kriteria penerima transparan dan melalui pendaftaran terbuka",
    tip: "Pemberian dana bantuan tidak pernah menggunakan pesan acak WhatsApp tanpa proses verifikasi data.",
  },
  {
    id: "aid_official_hotline",
    category: "bantuan",
    label: "Nomor aduan sesuai dengan kontak resmi kementerian",
    tip: "Cek nomor call center resmi kementerian atau lembaga penyalur terkait sebelum merespons.",
  },
];
