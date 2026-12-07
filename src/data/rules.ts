export type RiskSeverity = "warning" | "danger";

export type IndicatorCategory =
  | "advance_fee"
  | "unrealistic_promise"
  | "urgency"
  | "sensitive_data"
  | "url_pattern";

export interface DetectionRule {
  id: string;
  category: IndicatorCategory;
  severity: RiskSeverity;
  keywords: string[];
  regex?: RegExp;
  title: string;
  reason: string;
  recommendation: string;
}

export const DETECTION_RULES: DetectionRule[] = [
  // 1. Permintaan Biaya di Muka (Advance Fee) - Bahaya Tinggi
  {
    id: "fee_travel",
    category: "advance_fee",
    severity: "danger",
    keywords: [
      "biaya travel",
      "agen travel",
      "biaya akomodasi",
      "biaya tiket",
      "tiket pesawat",
      "reimburse",
      "diganti setibanya",
      "biaya penginapan",
      "biaya transportasi",
      "biaya reservasi",
      "biaya akomodasi dan transportasi",
    ],
    title: "Permintaan Biaya Travel / Tiket",
    reason:
      "Perusahaan resmi tidak pernah mewajibkan kandidat memesan tiket melalui agen travel tertentu dengan dalih diganti (reimburse) kemudian.",
    recommendation:
      "Jangan mentransfer uang sepeser pun. Konfirmasi ke kanal rekrutmen resmi instansi yang bersangkutan.",
  },
  {
    id: "fee_registration",
    category: "advance_fee",
    severity: "danger",
    keywords: [
      "biaya administrasi",
      "biaya registrasi",
      "biaya formulir",
      "biaya seragam",
      "biaya pelatihan",
      "biaya psikotes",
      "uang jaminan",
      "uang deposit",
      "biaya materai",
      "biaya pendaftaran",
    ],
    title: "Pungutan Biaya Pendaftaran / Seragam / Pelatihan",
    reason:
      "Undang-Undang Ketenagakerjaan melarang pemungutan biaya dalam proses rekrutmen tenaga kerja.",
    recommendation:
      "Tolak permintaan transfer uang. Perusahaan bonafide menanggung penuh proses seleksi dan seragam.",
  },

  // 2. Janji Gaji / Pencairan Tidak Realistis
  {
    id: "unrealistic_freelance",
    category: "unrealistic_promise",
    severity: "danger",
    keywords: [
      "tugas like",
      "like and subscribe",
      "tugas follow",
      "nonton video dapat uang",
      "review google maps",
      "komisi harian 500",
      "komisi 1 juta",
      "pekerjaan paruh waktu online",
      "penghasilan 2-5 juta per hari",
      "penghasilan jutaan per hari",
      "gaji per hari",
      "hanya modal hp",
      "tanpa pengalaman gaji besar",
    ],
    title: "Janji Komisi Nonton/Like/Follow Tidak Realistis",
    reason:
      "Modus tugas berbayar (task scam) sering memberi keuntungan kecil di awal, lalu meminta deposit besar yang tidak bisa ditarik kembali.",
    recommendation:
      "Hentikan interaksi. Jangan menaruh uang deposit pada platform kerja lepas berbasis tugas sederhana.",
  },
  {
    id: "unrealistic_aid",
    category: "unrealistic_promise",
    severity: "warning",
    keywords: [
      "pencairan instan",
      "cair tanpa seleksi",
      "bantuan langsung cair",
      "dana hibah cuma-cuma",
      "beasiswa tanpa syarat",
      "semua pasti lolos",
      "penerima terpilih dana",
    ],
    title: "Klaim Bantuan Dana Tanpa Seleksi",
    reason:
      "Program bantuan dan beasiswa resmi selalu memiliki kriteria seleksi yang transparan dan dapat ditelusuri.",
    recommendation:
      "Verifikasi pengumuman bantuan lewat portal resmi kementerian (misal: kemdikbud.go.id atau kemensos.go.id).",
  },

  // 3. Desakan Waktu (Urgency)
  {
    id: "urgency_pressure",
    category: "urgency",
    severity: "warning",
    keywords: [
      "segera hubungi",
      "dalam waktu 1x24 jam",
      "dalam waktu 24 jam",
      "kuota tersisa 2",
      "kuota tersisa 3",
      "kuota terbatas",
      "sebelum hangus",
      "sebelum dibatalkan",
      "hanya berlaku hari ini",
      "transfer sekarang",
      "segera konfirmasi",
      "kesempatan terakhir",
    ],
    title: "Tekanan Waktu dan Kuota Terbatas",
    reason:
      "Pelaku sengaja menciptakan kepanikan agar korban tidak sempat berpikir logis atau berkonsultasi dengan orang terdekat.",
    recommendation:
      "Tetap tenang dan jangan terburu-buru mengambil keputusan finansial atau memberikan data pribadi.",
  },

  // 4. Permintaan Data Sensitif
  {
    id: "sensitive_security_data",
    category: "sensitive_data",
    severity: "danger",
    keywords: [
      "kirim kode otp",
      "kode otp",
      "kode verifikasi sms",
      "nomor kartu debit",
      "nomor cvv",
      "nomor cvc",
      "pin atm",
      "password akun",
      "m-banking",
      "user id dan password",
    ],
    title: "Permintaan Kode Keamanan (OTP / PIN / CVV)",
    reason:
      "Kode OTP, PIN, dan CVV adalah kunci rahasia akun perbankanmu. Pihak resmi tidak pernah meminta kode rahasia ini.",
    recommendation:
      "Jangan pernah berikan kode ini kepada siapa pun dengan alasan apa pun. Akunmu terancam dibobol.",
  },
  {
    id: "sensitive_identity_data",
    category: "sensitive_data",
    severity: "warning",
    keywords: [
      "foto ktp dan kk",
      "selfie pegang ktp",
      "foto selfie dengan ktp",
      "kirim foto ktp",
      "buku tabungan",
      "nama gadis ibu kandung",
    ],
    title: "Permintaan Dokumen Kependudukan Sensitif di Awal",
    reason:
      "Foto KTP bersama selfie berisiko tinggi disalahgunakan oleh sindikat kejahatan untuk pinjaman online ilegal atau pembobolan rekening.",
    recommendation:
      "Pastikan proses rekrutmen sudah melalui tahap wawancara resmi sebelum menyerahkan dokumen identitas berharga.",
  },

  // 5. Pola Tautan Berbahaya (URL Analysis)
  {
    id: "url_shortener",
    category: "url_pattern",
    severity: "warning",
    keywords: [
      "bit.ly",
      "s.id",
      "tinyurl.com",
      "linktr.ee",
      "cutt.ly",
      "is.gd",
      "shorturl.at",
      "rebrand.ly",
    ],
    title: "Tautan Pemendek (Link Shortener)",
    reason:
      "Tautan pemendek menyembunyikan alamat situs sebenarnya sehingga pengguna tidak bisa memeriksa domain tujuan asli.",
    recommendation:
      "Hindari membuka tautan singkat dari sumber yang belum diverifikasi secara resmi.",
  },
  {
    id: "url_chat_app",
    category: "url_pattern",
    severity: "warning",
    keywords: [
      "wa.me",
      "api.whatsapp.com",
      "chat.whatsapp.com",
      "t.me",
      "telegram.me",
    ],
    title: "Pengalihan ke Percakapan Pribadi (WhatsApp / Telegram)",
    reason:
      "Pelaku memindahkan percakapan ke aplikasi pesan instan agar terhindar dari pemantauan sistem pengawasan platform pencari kerja.",
    recommendation:
      "Waspadai rekruter yang menolak komunikasi lewat email domain resmi perusahaan.",
  },
  {
    id: "url_suspicious_domain",
    category: "url_pattern",
    severity: "danger",
    keywords: [
      ".xyz",
      ".top",
      ".click",
      ".club",
      ".live",
      "blogspot.com",
      "wordpress.com",
      "sites.google.com",
      "weebly.com",
      "wixsite.com",
    ],
    title: "Domain Gratisan / Ekstensi Mencurigakan",
    reason:
      "Perusahaan besar dan lembaga pemerintah tidak memakai situs gratisan seperti blogspot atau ekstensi murah (.xyz/.top) untuk rekrutmen atau bantuan dana.",
    recommendation:
      "Cari situs karir resmi perusahaan melalui mesin pencari dengan domain tingkat utama (seperti .co.id, .com, atau .go.id).",
  },
];
