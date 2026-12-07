export type IncidentType = "money" | "data" | "link";

export interface EmergencyActionStep {
  id: string;
  stepNumber: number;
  title: string;
  summary: string;
  badge: string;
  urgencyLevel: "immediate" | "high" | "followup";
  detailedInstructions: string[];
  checklistItems: string[];
  hotlines?: {
    name: string;
    contact: string;
    type: "phone" | "website" | "app";
    url?: string;
  }[];
}

export interface IncidentGuide {
  id: IncidentType;
  title: string;
  subtitle: string;
  reassurance: string;
  steps: EmergencyActionStep[];
}

export const EMERGENCY_INCIDENTS: Record<IncidentType, IncidentGuide> = {
  money: {
    id: "money",
    title: "Sudah Kirim Uang",
    subtitle: "Transfer biaya tiket, biaya registrasi, jaminan kerja, atau deposit tugas",
    reassurance:
      "Tarik napas panjang. Kamu tidak sendirian. Semakin cepat kita bertindak dalam hitungan jam pertama, semakin besar peluang rekening penipu dibekukan oleh pihak perbankan.",
    steps: [
      {
        id: "step_money_1",
        stepNumber: 1,
        title: "Hentikan Semua Transfer & Simpan Bukti",
        summary: "Jangan kirim uang tambahan dengan alasan apa pun.",
        badge: "Tindakan Detik Ini",
        urgencyLevel: "immediate",
        detailedInstructions: [
          "Pelaku biasanya beralasan transfermu kurang, salah kode unik, atau butuh biaya pencairan. Itu 100% jebakan lanjutan. Jangan kirim uang lagi.",
          "Ambil tangkapan layar (screenshot) bukti mutasi transfer yang memuat nomor rekening tujuan, nama penerima, waktu transfer, dan bank tujuan.",
          "Ambil screenshot percakapan lengkap di WhatsApp atau Telegram sebelum pelaku menghapus pesan.",
        ],
        checklistItems: [
          "Tolak tegas jika diminta transfer biaya verifikasi tambahan",
          "Simpan bukti transfer dan nomor rekening penipu",
          "Simpan rekaman chat dan nomor kontak penipu",
        ],
      },
      {
        id: "step_money_2",
        stepNumber: 2,
        title: "Hubungi Bank Kamu & Bank Penipu",
        summary: "Minta pembekuan rekening penampung penipuan secepatnya.",
        badge: "Prioritas Utama",
        urgencyLevel: "immediate",
        detailedInstructions: [
          "Segera telepon call center bank tempat kamu mengirim uang dan jelaskan bahwa kamu menjadi korban penipuan rekayasa sosial (fraud transfer).",
          "Minta nomor laporan resmi kepolisian / berita acara aduan perbankan agar pihak bank pengirim dapat menghubungi bank penerima untuk memblokir saldo penipu.",
          "Jika transfer melalui e-wallet (DANA, OVO, GoPay), laporkan via menu bantuan aplikasi resmi untuk membekukan akun e-wallet penipu.",
        ],
        checklistItems: [
          "Telepon call center bank pengirim",
          "Catat nomor tiket laporan aduan dari customer service",
          "Minta surat keterangan penipuan untuk proses blokir rekening penerima",
        ],
        hotlines: [
          { name: "Halo BCA", contact: "1500888", type: "phone" },
          { name: "Mandiri Call", contact: "14000", type: "phone" },
          { name: "Contact BRI", contact: "1500017", type: "phone" },
          { name: "BNI Call", contact: "1500046", type: "phone" },
          { name: "Bantuan DANA", contact: "1500445", type: "phone" },
        ],
      },
      {
        id: "step_money_3",
        stepNumber: 3,
        title: "Lapor ke Kanal Resmi Pemerintah & Siber Polri",
        summary: "Laporkan nomor rekening penipu agar tidak ada korban lain.",
        badge: "Pelaporan Resmi",
        urgencyLevel: "high",
        detailedInstructions: [
          "Laporkan nomor rekening penipu ke CekRekening.id milik Kementerian Komunikasi dan Informatika (Kominfo). Rekening yang dilaporkan akan masuk daftar hitam nasional.",
          "Buat laporan ke Patroli Siber (Bareskrim Polri) melalui portal patrolisiber.id dengan melampirkan kronologi dan tangkapan layar bukti transfer.",
          "Jika melibatkan lowongan kerja palsu, laporkan akun penyedia loker ke Kemnaker melalui portal bantuan SIAPkerja.",
        ],
        checklistItems: [
          "Laporkan rekening ke CekRekening.id (Kominfo)",
          "Buat aduan di portal PatroliSiber.id (Polri)",
          "Blokir dan laporkan nomor telepon penipu di aplikasi WhatsApp",
        ],
        hotlines: [
          {
            name: "CekRekening.id (Kominfo)",
            contact: "cekrekening.id",
            type: "website",
            url: "https://cekrekening.id",
          },
          {
            name: "Patroli Siber Polri",
            contact: "patrolisiber.id",
            type: "website",
            url: "https://patrolisiber.id",
          },
          {
            name: "Lapor.go.id (SP4N Lapor)",
            contact: "lapor.go.id",
            type: "website",
            url: "https://www.lapor.go.id",
          },
        ],
      },
    ],
  },

  data: {
    id: "data",
    title: "Sudah Isi Data Pribadi",
    subtitle: "Foto KTP, Kartu Keluarga, selfie pegang KTP, atau kode OTP",
    reassurance:
      "Kejadian ini umum dialami pencari kerja pemula. Kita perlu segera memperketat keamanan akun perbankan dan dokumen identitas agar tidak disalahgunakan untuk pinjaman daring.",
    steps: [
      {
        id: "step_data_1",
        stepNumber: 1,
        title: "Jika Kode OTP / PIN Sempat Diberikan: Amankan Akun Bank",
        summary: "Ubah PIN dan kata sandi aplikasi perbankan sekarang juga.",
        badge: "Darurat Keamanan",
        urgencyLevel: "immediate",
        detailedInstructions: [
          "Buka aplikasi mobile banking dan e-wallet kamu, lalu segera ganti PIN dan password.",
          "Jika kamu menerima notifikasi login tak dikenal, segera telepon bank untuk meminta pemblokiran sementara akses m-banking.",
          "Aktifkan otentikasi dua langkah (2FA) menggunakan aplikasi autentikator (Google Authenticator) bukan via SMS.",
        ],
        checklistItems: [
          "Ubah PIN mobile banking & ATM",
          "Ubah password email utama dan akun perbankan",
          "Periksa daftar perangkat yang terhubung (linked devices) di WhatsApp & email",
        ],
      },
      {
        id: "step_data_2",
        stepNumber: 2,
        title: "Cek Status SLIK OJK (Antisipasi Pinjol Ilegal)",
        summary: "Pantau riwayat kredit agar identitasmu tidak dipakai pinjol fiktif.",
        badge: "Perlindungan Identitas",
        urgencyLevel: "high",
        detailedInstructions: [
          "Sindikat pencuri data sering menggunakan foto KTP korban untuk mengajukan pinjaman online ilegal.",
          "Ajukan pengecekan riwayat kredit melalui iDebku OJK (idebku.ojk.go.id) untuk melihat apakah ada kredit atau pinjaman tidak dikenal yang terdaftar atas namamu.",
          "Jika ada nomor asing yang menagih utang yang tidak pernah kamu buat, laporkan ke Satgas Pasti (Satgas Waspada Investasi OJK).",
        ],
        checklistItems: [
          "Minta permohonan informasi debitur di iDebku OJK",
          "Tolak dan rekam jika ada penagih pinjol yang mengatasnamakan dirimu",
        ],
        hotlines: [
          {
            name: "iDebku OJK (Cek Riwayat Kredit)",
            contact: "idebku.ojk.go.id",
            type: "website",
            url: "https://idebku.ojk.go.id",
          },
          {
            name: "Kontak OJK 157",
            contact: "157",
            type: "phone",
          },
        ],
      },
      {
        id: "step_data_3",
        stepNumber: 3,
        title: "Buat Surat Keterangan Kehilangan / Penyalahgunaan Data",
        summary: "Kunjungi kantor polisi terdekat untuk membuat bukti perlindungan hukum.",
        badge: "Bukti Hukum",
        urgencyLevel: "followup",
        detailedInstructions: [
          "Datang ke Polsek atau Polres terdekat untuk membuat Surat Tanda Penerimaan Laporan (STPL) terkait dugaan kebocoran/penyalahgunaan data pribadi KTP.",
          "Surat keterangan ini menjadi bukti kuat bahwa kamu adalah korban penipuan identitas apabila di masa depan ada pihak pinjol yang menagih tagihan fiktif.",
        ],
        checklistItems: [
          "Cetak tangkapan layar formulir phising yang sempat kamu isi",
          "Bawa fotokopi KTP ke kantor polisi untuk buat laporan tertulis",
          "Simpan lembar salinan laporan polisi sebagai arsip pelindung",
        ],
      },
    ],
  },

  link: {
    id: "link",
    title: "Sudah Klik Tautan atau Unduh File",
    subtitle: "Membuka link web asing atau mengunduh file APK undangan/surat",
    reassurance:
      "Tetap tenang. Mengklik tautan tidak selalu berarti perangkat langsung diretas. Mari kita amankan izin aplikasi dan jaringan perangkatmu saat ini juga.",
    steps: [
      {
        id: "step_link_1",
        stepNumber: 1,
        title: "Putuskan Sambungan Internet & Periksa File Unduhan",
        summary: "Hentikan transmisi data yang mungkin sedang berjalan di latar belakang.",
        badge: "Isolasi Perangkat",
        urgencyLevel: "immediate",
        detailedInstructions: [
          "Segera matikan Wi-Fi dan Data Seluler pada HP atau laptop kamu.",
          "Buka folder 'Download' atau 'Unduhan' di HP kamu. Jika ada file berakhiran .apk yang terunduh, HAPUS SEGERA tanpa pernah membukanya.",
          "Jika file APK tersebut terlanjur terpasang (di-install), masuk ke Pengaturan HP > Aplikasi > cari aplikasi asing yang mencurigakan > Hapus Instalasi (Uninstall).",
        ],
        checklistItems: [
          "Matikan sambungan data seluler dan Wi-Fi",
          "Hapus file .apk mencurigakan di folder Unduhan",
          "Cek daftar aplikasi terpasang di HP dan hapus aplikasi tak dikenal",
        ],
      },
      {
        id: "step_link_2",
        stepNumber: 2,
        title: "Periksa Izin Akses SMS & Notifikasi",
        summary: "Cegah malware membaca kode OTP yang masuk ke SMS.",
        badge: "Pencegahan Malware",
        urgencyLevel: "high",
        detailedInstructions: [
          "Malware undangan palsu biasanya mencuri kode OTP dengan meminta izin membaca SMS.",
          "Buka Pengaturan HP > Privasi & Keamanan > Manajer Izin (Permission Manager) > Izin SMS.",
          "Pastikan tidak ada aplikasi mencurigakan atau aplikasi tanpa nama yang memiliki izin membaca SMS.",
        ],
        checklistItems: [
          "Periksa izin SMS pada Manajer Izin HP",
          "Cabut izin akses notifikasi untuk aplikasi tak dikenal",
          "Jalankan pemindaian Google Play Protect di Play Store",
        ],
      },
      {
        id: "step_link_3",
        stepNumber: 3,
        title: "Bersihkan Cache & Laporkan Tautan Berbahaya",
        summary: "Hapus riwayat peramban dan adukan situs phising ke Kominfo.",
        badge: "Pembersihan",
        urgencyLevel: "followup",
        detailedInstructions: [
          "Buka peramban (Chrome/Safari), lalu bersihkan riwayat penelusuran, cookie, dan data situs yang tersimpan.",
          "Laporkan URL phising tersebut ke AduanKonten.id agar tautan diblokir oleh Kominfo melalui program Trust Positif.",
        ],
        checklistItems: [
          "Hapus cookies & cache di browser HP/komputer",
          "Laporkan URL situs ke AduanKonten Kominfo",
        ],
        hotlines: [
          {
            name: "Aduan Konten Kominfo",
            contact: "aduankonten.id",
            type: "website",
            url: "https://aduankonten.id",
          },
          {
            name: "WhatsApp Aduan Kominfo",
            contact: "08119224545",
            type: "phone",
          },
        ],
      },
    ],
  },
};
