export type ModusCategory =
  | "loker"
  | "interview"
  | "bantuan"
  | "data";

export interface ModusStep {
  stepNumber: number;
  phaseName: string;
  action: string;
  redFlagNotice: string;
}

export interface ModusItem {
  id: string;
  category: ModusCategory;
  categoryLabel: string;
  title: string;
  shortSummary: string;
  targetVictim: string;
  anatomy: ModusStep[];
  howToSpot: string[];
  safeAlternative: string;
}

export const MODUS_CATEGORIES = [
  { id: "all", label: "Semua Modus" },
  { id: "loker", label: "Loker Bodong" },
  { id: "interview", label: "Wawancara Janggal" },
  { id: "bantuan", label: "Bantuan / Beasiswa Palsu" },
  { id: "data", label: "Jebakan Data Pribadi" },
];

export const MODUS_ITEMS: ModusItem[] = [
  {
    id: "modus_travel_ticket",
    category: "loker",
    categoryLabel: "Loker Bodong",
    title: "Panggilan Tes Luar Kota & Wajib Pesan Tiket Travel Rekanan",
    shortSummary:
      "Korban dinyatakan lolos berkas perusahaan BUMN ternama, lalu diwajibkan membeli tiket melalui biro perjalanan tertentu dengan janji diganti setibanya di hotel.",
    targetVictim: "Lulusan baru (fresh graduate) dan pencari kerja luar daerah.",
    anatomy: [
      {
        stepNumber: 1,
        phaseName: "Umpan Surat Lolos Berkas",
        action:
          "Pelaku mengirim PDF panggilan seleksi mengatasnamakan BUMN besar lengkap dengan stempel dan kop surat palsu.",
        redFlagNotice: "Surat memuat puluhan nama peserta lain untuk menciptakan rasa percaya semu.",
      },
      {
        stepNumber: 2,
        phaseName: "Kewajiban Agen Travel",
        action:
          "Peserta diinstruksikan harus menghubungi kontak WhatsApp agen travel rekanan untuk pemesanan tiket pesawat dan hotel.",
        redFlagNotice: "Alasan pihak panitia adalah demi efisiensi jadwal dan akomodasi terpusat.",
      },
      {
        stepNumber: 3,
        phaseName: "Janji Penggantian Dana (Reimburse)",
        action:
          "Korban mentransfer biaya jutaan rupiah ke rekening travel fiktif dengan iming-iming uang diganti tunai di lokasi tes.",
        redFlagNotice: "Waktu transfer dibatasi hanya 2 sampai 4 jam dengan ancaman kuota digantikan orang lain.",
      },
      {
        stepNumber: 4,
        phaseName: "Pelaku Menghilang",
        action:
          "Setelah uang masuk, tiket tidak pernah diterbitkan dan nomor korban langsung diblokir. Lokasi hotel tidak pernah dipesan.",
        redFlagNotice: "Pihak perusahaan asli mengonfirmasi tidak ada rekrutmen di lokasi tersebut.",
      },
    ],
    howToSpot: [
      "Perusahaan BUMN dan multinasional tidak pernah bekerja sama dengan agen travel mana pun untuk seleksi kerja.",
      "Perusahaan asli menanggung tiket langsung (dibelikan oleh perusahaan) atau seleksi dilaksanakan di cabang kota terdekat.",
      "Email pengirim menggunakan domain gratisan (@gmail.com, @yahoo.com) bukan domain perusahaan (@pertamina.com atau sejenisnya).",
    ],
    safeAlternative:
      "Periksa pengumuman rekrutmen bersama di situs resmi fhcibumn.id atau website karir resmi instansi yang bersangkutan.",
  },

  {
    id: "modus_freelance_task",
    category: "loker",
    categoryLabel: "Loker Bodong",
    title: "Freelance Part-Time Nonton Video / Like Produk (Task Scam)",
    shortSummary:
      "Menawarkan gaji harian ratusan ribu hanya bermodalkan jempol dan HP untuk menonton YouTube atau memberi ulasan Google Maps, berujung setoran deposit.",
    targetVictim: "Pelajar, mahasiswa, dan ibu rumah tangga yang mencari kerja sambilan.",
    anatomy: [
      {
        stepNumber: 1,
        phaseName: "Pesan Tawaran WhatsApp / Telegram",
        action:
          "Nomor tak dikenal mengaku sebagai rekruter platform e-commerce menawarkan pekerjaan paruh waktu santai.",
        redFlagNotice: "Gaji dijanjikan Rp 300.000 sampai Rp 1.500.000 per hari hanya dengan memberi like.",
      },
      {
        stepNumber: 2,
        phaseName: "Tugas Pancingan Berbayar Lancar",
        action:
          "Korban diminta menyelesaikan 3 tugas pertama (misal like video) dan benar-benar dikirimi uang komisi kecil (Rp 30.000).",
        redFlagNotice: "Uang pancingan ditransfer agar korban percaya sistem ini nyata dan jujur.",
      },
      {
        stepNumber: 3,
        phaseName: "Tugas Khusus dengan Sistem Deposit",
        action:
          "Korban dimasukkan ke grup Telegram dan diminta menyetor uang deposit (misal Rp 1.000.000) untuk membuka misi berhadiah komisi 30%.",
        redFlagNotice: "Pelaku menggunakan testimoni palsu dari anggota komplotan di dalam grup.",
      },
      {
        stepNumber: 4,
        phaseName: "Saldo Terkunci & Pemerasan Berulang",
        action:
          "Saat korban ingin menarik dana, sistem beralasan salah kode, skor kredit rendah, atau pajak pencairan, memaksa transfer dana lebih besar lagi.",
        redFlagNotice: "Uang deposit tidak akan pernah bisa ditarik kembali.",
      },
    ],
    howToSpot: [
      "Tidak ada pekerjaan profesional yang membayar jutaan rupiah per hari hanya untuk menonton video atau menekan tombol suka.",
      "Pekerjaan yang meminta calon pekerja menyetorkan uang terlebih dahulu (deposit) adalah bentuk penipuan piramida/ponzi.",
      "Komunikasi dialihkan ke aplikasi Telegram dengan banyak bot pendukung yang pura-pura bersyukur telah cair.",
    ],
    safeAlternative:
      "Cari pekerjaan lepas resmi di platform terpercaya seperti Fastwork, Sribulancer, atau Upwork yang memiliki sistem penjaminan dana (escrow).",
  },

  {
    id: "modus_interview_night",
    category: "interview",
    categoryLabel: "Wawancara Janggal",
    title: "Panggilan Wawancara di Ruko Kosong & Penahanan Ijazah",
    shortSummary:
      "Undangan wawancara di alamat ruko yang tidak sesuai profil perusahaan, meminta uang tes psikotes langsung di tempat, atau menahan ijazah asli.",
    targetVictim: "Pencari kerja lulusan SMK/SMA yang belum berpengalaman.",
    anatomy: [
      {
        stepNumber: 1,
        phaseName: "Panggilan Cepat Tanpa Seleksi",
        action:
          "Baru mengirim surat lamaran, korban langsung dipanggil wawancara keesokan harinya tanpa ada tinjauan kualifikasi.",
        redFlagNotice: "Nama PT sering berganti-ganti atau mencantumkan banyak posisi sekaligus.",
      },
      {
        stepNumber: 2,
        phaseName: "Lokasi Kantor Mencurigakan",
        action:
          "Alamat kantor berada di deretan ruko sepi tanpa plang nama permanen, hanya spanduk banner sementara.",
        redFlagNotice: "Suasana kantor tidak seperti tempat kerja operasional, banyak pelamar lain mengantre di lorong.",
      },
      {
        stepNumber: 3,
        phaseName: "Pungutan Biaya Seragam & Penahanan Dokumen",
        action:
          "Pewawancara menyatakan korban langsung diterima hari itu juga, namun wajib membayar uang formulir/seragam Rp 600.000.",
        redFlagNotice: "Jika tidak ada uang tunai, ijazah asli diminta sebagai jaminan di tempat.",
      },
      {
        stepNumber: 4,
        phaseName: "Pekerjaan Tidak Pernah Ada",
        action:
          "Korban ditempatkan bukan sebagai staf administrasi melainkan dipaksa mencari orang baru (rekruter sistem piramida) atau tidak pernah dihubungi lagi.",
        redFlagNotice: "Ijazah sulit diambil kembali tanpa membayar uang tebusan.",
      },
    ],
    howToSpot: [
      "Perusahaan legal memiliki kantor fisik dengan plang resmi dan dapat dicek ulasannya di Google Maps secara organik.",
      "Perusahaan tidak boleh menahan dokumen asli ijazah sebagai syarat masuk tanpa persetujuan tertulis yang sah dan asuransi penyimpanan.",
      "Tidak ada wawancara kerja profesional yang meminta uang tunai di meja resepsionis.",
    ],
    safeAlternative:
      "Cek legalitas badan usaha perusahaan di situs Direktorat Jenderal Administrasi Hukum Umum (AHU Online) kemenkumham.go.id.",
  },

  {
    id: "modus_fake_scholarship",
    category: "bantuan",
    categoryLabel: "Bantuan / Beasiswa Palsu",
    title: "Tautan Subsidi Kuota & Bantuan Biaya Hidup Palsu",
    shortSummary:
      "Tautan phising disebarkan lewat grup keluarga atau media sosial dengan iming-iming bantuan kuota Kemendikbud 50GB atau dana tunai Rp 4 juta.",
    targetVictim: "Siswa sekolah, mahasiswa, dan masyarakat umum penerima bansos.",
    anatomy: [
      {
        stepNumber: 1,
        phaseName: "Sebaran Pesan Berantai di Media Sosial",
        action:
          "Pesan berantai disebarkan via WhatsApp atau Facebook: 'Pemerintah membagikan bantuan subsidi kuota 50GB untuk seluruh pelajar'.",
        redFlagNotice: "Pesan menggunakan tanda seru berlebih dan memohon agar diteruskan ke 5 grup lain.",
      },
      {
        stepNumber: 2,
        phaseName: "Situs Phising Mirip Portal Resmi",
        action:
          "Tautan mengarah ke situs web tiruan dengan logo kementerian dan kolom isian nama serta nomor handphone.",
        redFlagNotice: "Alamat web menggunakan ekstensi aneh seperti .xyz, .site, atau blogspot gratisan.",
      },
      {
        stepNumber: 3,
        phaseName: "Permintaan Kode OTP SMS",
        action:
          "Setelah nomor diisi, situs meminta korban memasukkan 6 digit kode yang dikirimkan via SMS.",
        redFlagNotice: "SMS tersebut sebenarnya adalah kode masuk akun WhatsApp atau kode transaksi e-wallet.",
      },
      {
        stepNumber: 4,
        phaseName: "Akun Dibajak & Kerugian Saldo",
        action:
          "Nomor WhatsApp korban diambil alih untuk menipu kontak teman-temannya, atau saldo pulsa/e-wallet tersedot habis.",
        redFlagNotice: "Bantuan kuota atau dana yang dijanjikan tidak pernah ada.",
      },
    ],
    howToSpot: [
      "Kementerian tidak pernah menyalurkan bantuan melalui situs pemendek tautan (bit.ly, s.id) atau domain selain .go.id.",
      "Bantuan kuota resmi disalurkan langsung ke nomor yang terdaftar di Data Pokok Pendidikan (Dapodik) sekolah tanpa perlu verifikasi kode SMS.",
      "Pemerintah tidak pernah meminta pengguna membagikan link ke sejumlah grup WhatsApp sebagai syarat pencairan.",
    ],
    safeAlternative:
      "Cek informasi program beasiswa dan bantuan langsung melalui portal resmi puslapdik.kemdikbud.go.id atau beasiswa.kemdikbud.go.id.",
  },

  {
    id: "modus_data_trap",
    category: "data",
    categoryLabel: "Jebakan Data Pribadi",
    title: "Formulir Rekrutmen Phising: Pengumpulan Foto KTP & Selfie",
    shortSummary:
      "Formulir online yang meminta foto KTP tampak depan dan belakang beserta foto selfie memegang KTP sejak tahap awal sebelum ada seleksi.",
    targetVictim: "Pelamar kerja online yang belum memahami bahaya kebocoran data KTP.",
    anatomy: [
      {
        stepNumber: 1,
        phaseName: "Iklan Lowongan Kerja Menggiurkan",
        action:
          "Iklan dipasang di grup media sosial atau platform loker umum untuk posisi umum seperti data entry atau admin gudang.",
        redFlagNotice: "Syarat kualifikasi sangat longgar namun gaji ditawarkan di atas rata-rata UMR.",
      },
      {
        stepNumber: 2,
        phaseName: "Formulir Google Form / Situs Asing",
        action:
          "Pelamar diarahkan untuk mengisi formulir daring yang mewajibkan upload foto identitas lengkap.",
        redFlagNotice: "Formulir mewajibkan upload KTP, KK, buku tabungan, dan foto selfie pegang KTP.",
      },
      {
        stepNumber: 3,
        phaseName: "Data Dijual ke Sindikat Pinjol",
        action:
          "Pelamar tidak pernah dipanggil wawancara. Data identitas dan foto selfie dijual ke sindikat pinjaman daring ilegal.",
        redFlagNotice: "Beberapa bulan kemudian, korban tiba-tiba ditagih hutang pinjaman yang tidak pernah diajukan.",
      },
      {
        stepNumber: 4,
        phaseName: "Skor Kredit Debitur Rusak",
        action:
          "Nama korban masuk dalam daftar riwayat kredit macet di SLIK OJK sehingga korban kesulitan mengajukan beasiswa atau kredit resmi di masa depan.",
        redFlagNotice: "Pihak pinjol ilegal meneror kontak darurat korban.",
      },
    ],
    howToSpot: [
      "Perusahaan profesional pada tahap awal hanya membutuhkan Resume/CV dan portofolio, bukan foto KTP atau KK.",
      "Foto KTP dan nomor rekening baru diminta ketika kandidat telah resmi menandatangani kontrak kerja (offering letter).",
      "Formulir pendaftaran resmi selalu berada pada sistem Applicant Tracking System (ATS) terpercaya seperti Jobstreet, Glints, Kalibrr, atau portal karir internal.",
    ],
    safeAlternative:
      "Jika terpaksa melampirkan fotokopi KTP, selalu berikan watermark teks di atas gambar KTP: 'HANYA UNTUK KEPERLUAN LAMARAN KERJA DI PT X TANGGAL DD/MM/YYYY'.",
  },
];
