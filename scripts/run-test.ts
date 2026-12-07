import { analyzeSuspiciousText } from "../src/utils/checkerEngine";
import { PRESET_TEST_CASES } from "../src/data/presets";

interface TestCase {
  name: string;
  category: "loker" | "bantuan";
  text: string;
  expectedRiskLevel: "safe" | "warning" | "danger";
  mustHaveRuleTitles?: string[];
  mustNotHaveRuleTitles?: string[];
  mustHaveUrls?: string[];
}

const TEST_SUITE: TestCase[] = [
  // 1. Preset "Contoh aman" BCA: harus SAFE dan tidak ada indikator bahaya
  {
    name: "Preset: Contoh Aman Resmi BCA (Pengumuman edukasi pencegahan penipuan)",
    category: "loker",
    text: PRESET_TEST_CASES.find((p) => p.id === "safe_example")!.text,
    expectedRiskLevel: "safe",
    mustNotHaveRuleTitles: [
      "Permintaan Biaya Travel / Tiket",
      "Pungutan Biaya Pendaftaran / Seragam / Pelatihan",
    ],
  },

  // 2. Preset "Loker mencurigakan" Pertamina: harus DANGER
  {
    name: "Preset: Loker Mencurigakan Pertamina",
    category: "loker",
    text: PRESET_TEST_CASES.find((p) => p.id === "loker_scam")!.text,
    expectedRiskLevel: "danger",
    mustHaveRuleTitles: ["Permintaan Biaya Travel / Tiket"],
  },

  // 3. Preset "Bantuan palsu" Kemendikbud: harus DANGER
  {
    name: "Preset: Bantuan Palsu Kemendikbud",
    category: "bantuan",
    text: PRESET_TEST_CASES.find((p) => p.id === "aid_scam")!.text,
    expectedRiskLevel: "danger",
    mustHaveRuleTitles: ["Permintaan Kode Keamanan (OTP / PIN / CVV)"],
  },

  // 4. Versi penipuan aktif: bayar biaya formulir Rp150.000 ke rekening
  {
    name: "Kasus Aktif: Minta bayar biaya formulir ke rekening",
    category: "loker",
    text: "Selamat Anda lulus tahap awal seleksi. Silakan transfer bayar biaya formulir Rp150.000 ke rekening BCA 1234567890.",
    expectedRiskLevel: "danger",
    mustHaveRuleTitles: ["Pungutan Biaya Pendaftaran / Seragam / Pelatihan"],
  },

  // 5. Versi penipuan aktif: wajib pesan tiket lewat agen travel kami
  {
    name: "Kasus Aktif: Wajib pesan tiket lewat agen travel kami",
    category: "loker",
    text: "Peserta diwajibkan memesan tiket melalui agen travel kami untuk verifikasi kehadiran.",
    expectedRiskLevel: "danger",
    mustHaveRuleTitles: ["Permintaan Biaya Travel / Tiket"],
  },

  // 6. Teks campuran: satu kalimat negatif peringatan dan satu kalimat meminta uang aktif
  {
    name: "Kasus Campuran: Negasi di kalimat 1, permintaan aktif di kalimat 2",
    category: "loker",
    text: "Perusahaan kami tidak pernah memungut biaya pendaftaran. Namun untuk biaya seragam kerja, silakan transfer Rp250.000 sekarang juga.",
    expectedRiskLevel: "danger",
    mustHaveRuleTitles: ["Pungutan Biaya Pendaftaran / Seragam / Pelatihan"],
  },

  // 7. Negasi jauh di beda kalimat (tidak boleh membatalkan bahaya di kalimat lain)
  {
    name: "Kasus Negasi Jauh: Peringatan di kalimat berbeda",
    category: "loker",
    text: "Kami mengimbau masyarakat untuk selalu waspada terhadap penipuan. Seluruh calon karyawan wajib membayar uang jaminan training Rp500.000.",
    expectedRiskLevel: "danger",
    mustHaveRuleTitles: ["Pungutan Biaya Pendaftaran / Seragam / Pelatihan"],
  },

  // 8. Tautan resmi dengan tanda baca di akhir (titik, koma, kurung)
  {
    name: "Kasus Tautan Resmi dengan Tanda Baca (Titik, Koma, Kurung)",
    category: "loker",
    text: "Kunjungi portal karir resmi kami di https://karir.bca.co.id. Dapatkan info lebih lanjut di (https://bca.co.id), atau hubungi Halo BCA.",
    expectedRiskLevel: "safe",
    mustHaveUrls: ["https://karir.bca.co.id", "https://bca.co.id"],
  },

  // 9. Tautan pemendek (shortener)
  {
    name: "Kasus Tautan Pemendek (bit.ly)",
    category: "bantuan",
    text: "Daftar bantuan melalui tautan berikut: https://bit.ly/pencairan-dana-kemendikbud-2026.",
    expectedRiskLevel: "warning",
    mustHaveRuleTitles: ["Tautan Pemendek (Link Shortener)"],
  },

  // 10. Tautan domain tiruan (typosquatting)
  {
    name: "Kasus Tautan Domain Tiruan (typosquatting pertamina)",
    category: "loker",
    text: "Informasi jadwal seleksi dapat dilihat pada situs http://rekrutmen-pertamina-bumn.xyz/jadwal.",
    expectedRiskLevel: "danger",
    mustHaveRuleTitles: ["Indikasi Domain Tiruan (Typosquatting)"],
  },
];

console.log("======================================================================");
console.log("      HASIL PENGUJIAN LOGIKA DETEKSI CEK CEPAT WASPADIN");
console.log("======================================================================\n");

let passedCount = 0;
let failedCount = 0;

for (let i = 0; i < TEST_SUITE.length; i++) {
  const tc = TEST_SUITE[i];
  const res = analyzeSuspiciousText(tc.text, tc.category);

  let isPass = true;
  const failureReasons: string[] = [];

  // 1. Verifikasi Tingkat Risiko
  if (res.riskLevel !== tc.expectedRiskLevel) {
    isPass = false;
    failureReasons.push(
      `Tingkat risiko tidak cocok. Diharapkan: "${tc.expectedRiskLevel}", Didapat: "${res.riskLevel}" (Skor: ${res.score})`
    );
  }

  // 2. Verifikasi Aturan yang Wajib Muncul
  if (tc.mustHaveRuleTitles) {
    for (const expectedTitle of tc.mustHaveRuleTitles) {
      const found = res.findings.some(
        (f) => f.title.toLowerCase().includes(expectedTitle.toLowerCase())
      );
      if (!found) {
        isPass = false;
        failureReasons.push(`Harus memuat temuan: "${expectedTitle}", namun tidak ada.`);
      }
    }
  }

  // 3. Verifikasi Aturan yang TIDAK Boleh Muncul
  if (tc.mustNotHaveRuleTitles) {
    for (const forbiddenTitle of tc.mustNotHaveRuleTitles) {
      const found = res.findings.some(
        (f) => f.title.toLowerCase().includes(forbiddenTitle.toLowerCase())
      );
      if (found) {
        isPass = false;
        failureReasons.push(`TIDAK boleh memuat temuan: "${forbiddenTitle}", namun ditemukan.`);
      }
    }
  }

  // 4. Verifikasi Pembersihan Tautan
  if (tc.mustHaveUrls) {
    for (const expectedUrl of tc.mustHaveUrls) {
      if (!res.detectedUrls.includes(expectedUrl)) {
        isPass = false;
        failureReasons.push(`URL "${expectedUrl}" tidak terdeteksi bersih (Daftar: ${JSON.stringify(res.detectedUrls)})`);
      }
    }
  }

  if (isPass) {
    passedCount++;
    console.log(`[LULUS] [Uji #${i + 1}] ${tc.name}`);
    console.log(`        Status: ${res.riskLevel.toUpperCase()} | Skor: ${res.score} | Temuan: ${res.findings.length} | URL: ${res.detectedUrls.length}`);
    if (res.findings.length > 0) {
      console.log(`        Poin Temuan: ${res.findings.map((f) => f.title).join(", ")}`);
    }
  } else {
    failedCount++;
    console.log(`[GAGAL] [Uji #${i + 1}] ${tc.name}`);
    for (const r of failureReasons) {
      console.log(`        ! ${r}`);
    }
    console.log(`        Temuan aktual:`, res.findings.map((f) => f.title));
    console.log(`        URL terdeteksi:`, res.detectedUrls);
  }
  console.log("----------------------------------------------------------------------");
}

console.log(`\nTOTAL PENGUJIAN: ${TEST_SUITE.length}`);
console.log(`LULUS          : ${passedCount}`);
console.log(`GAGAL          : ${failedCount}`);

if (failedCount > 0) {
  process.exit(1);
} else {
  console.log("\n>>> SELURUH PENGUJIAN LOGIKA DETEKSI BERHASIL LULUS 100%! <<<\n");
}
