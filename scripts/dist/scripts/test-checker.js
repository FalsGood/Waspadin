"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const checkerEngine_ts_1 = require("../src/utils/checkerEngine.ts");
const presets_ts_1 = require("../src/data/presets.ts");
const TEST_SUITE = [
    // 1. Preset "Contoh aman" BCA: harus SAFE dan tidak ada indikator bahaya
    {
        name: "Preset: Contoh Aman Resmi BCA",
        category: "loker",
        text: presets_ts_1.PRESET_TEST_CASES.find((p) => p.id === "safe_example").text,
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
        text: presets_ts_1.PRESET_TEST_CASES.find((p) => p.id === "loker_scam").text,
        expectedRiskLevel: "danger",
        mustHaveRuleTitles: ["Permintaan Biaya Travel / Tiket"],
    },
    // 3. Preset "Bantuan palsu" Kemendikbud: harus DANGER
    {
        name: "Preset: Bantuan Palsu Kemendikbud",
        category: "bantuan",
        text: presets_ts_1.PRESET_TEST_CASES.find((p) => p.id === "aid_scam").text,
        expectedRiskLevel: "danger",
        mustHaveRuleTitles: ["Permintaan Kode Keamanan (OTP / PIN / CVV)"],
    },
    // 4. Versi penipuan aktif: bayar biaya formulir Rp150.000 ke rekening
    {
        name: "Kasus Aktif: Minta bayar biaya formulir ke rekening",
        category: "loker",
        text: "Selamat Anda lulus tahap awal. Silakan transfer bayar biaya formulir Rp150.000 ke rekening BCA 1234567890.",
        expectedRiskLevel: "danger",
        mustHaveRuleTitles: ["Pungutan Biaya Pendaftaran / Seragam / Pelatihan"],
    },
    // 5. Versi penipuan aktif: wajib pesan tiket lewat agen travel kami
    {
        name: "Kasus Aktif: Wajib pesan tiket lewat agen travel kami",
        category: "loker",
        text: "Peserta wajib memesan tiket melalui agen travel kami untuk verifikasi jadwal interview.",
        expectedRiskLevel: "danger",
        mustHaveRuleTitles: ["Permintaan Biaya Travel / Tiket"],
    },
    // 6. Teks campuran: satu kalimat negatif peringatan dan satu kalimat meminta uang
    {
        name: "Kasus Campuran: Negasi di kalimat 1, permintaan aktif di kalimat 2",
        category: "loker",
        text: "Perusahaan kami tidak pernah memungut biaya pendaftaran. Namun untuk biaya seragam kerja, silakan transfer Rp250.000 sekarang juga.",
        expectedRiskLevel: "danger",
        mustHaveRuleTitles: ["Pungutan Biaya Pendaftaran / Seragam / Pelatihan"],
    },
    // 7. Negasi jauh di beda kalimat (tidak boleh membatalkan bahaya di kalimat lain)
    {
        name: "Kasus Negasi Jauh: Beda kalimat terpisah",
        category: "loker",
        text: "Kami mengimbau masyarakat untuk waspada penipuan. Calon karyawan diwajibkan membayar uang jaminan training Rp500.000 sebelum mulai bekerja.",
        expectedRiskLevel: "danger",
        mustHaveRuleTitles: ["Pungutan Biaya Pendaftaran / Seragam / Pelatihan"],
    },
    // 8. Tautan resmi dengan tanda baca di akhir (titik, koma, kurung)
    {
        name: "Kasus Tautan Resmi dengan Tanda Baca",
        category: "loker",
        text: "Kunjungi portal resmi kami di https://karir.bca.co.id. Informasi lengkap di (https://bca.co.id), hubungi Halo BCA.",
        expectedRiskLevel: "safe",
    },
    // 9. Tautan pemendek (shortener)
    {
        name: "Kasus Tautan Pemendek (bit.ly)",
        category: "bantuan",
        text: "Daftar bantuan melalui tautan berikut: https://bit.ly/bantuan-sosial-2026.",
        expectedRiskLevel: "warning",
        mustHaveRuleTitles: ["Tautan Pemendek (Link Shortener)"],
    },
    // 10. Tautan domain tiruan (typosquatting)
    {
        name: "Kasus Tautan Domain Tiruan (typosquatting)",
        category: "loker",
        text: "Informasi jadwal seleksi dapat dilihat pada situs http://rekrutmen-pertamina-bumn.xyz/jadwal.",
        expectedRiskLevel: "danger",
        mustHaveRuleTitles: ["Indikasi Domain Tiruan (Typosquatting)"],
    },
];
console.log("=== MENJALANKAN PENGUJIAN LOGIKA DETEKSI CEK CEPAT WASPADIN ===\n");
let passedCount = 0;
let failedCount = 0;
for (let i = 0; i < TEST_SUITE.length; i++) {
    const tc = TEST_SUITE[i];
    const res = (0, checkerEngine_ts_1.analyzeSuspiciousText)(tc.text, tc.category);
    let isPass = true;
    const failureReasons = [];
    // Verifikasi tingkat risiko
    if (res.riskLevel !== tc.expectedRiskLevel) {
        isPass = false;
        failureReasons.push(`Tingkat risiko tidak cocok. Diharapkan: ${tc.expectedRiskLevel}, Didapat: ${res.riskLevel}`);
    }
    // Verifikasi aturan yang wajib muncul
    if (tc.mustHaveRuleTitles) {
        for (const expectedTitle of tc.mustHaveRuleTitles) {
            const found = res.findings.some((f) => f.title.toLowerCase().includes(expectedTitle.toLowerCase()));
            if (!found) {
                isPass = false;
                failureReasons.push(`Harus memuat temuan: "${expectedTitle}", namun tidak ada.`);
            }
        }
    }
    // Verifikasi aturan yang TIDAK boleh muncul
    if (tc.mustNotHaveRuleTitles) {
        for (const forbiddenTitle of tc.mustNotHaveRuleTitles) {
            const found = res.findings.some((f) => f.title.toLowerCase().includes(forbiddenTitle.toLowerCase()));
            if (found) {
                isPass = false;
                failureReasons.push(`TIDAK boleh memuat temuan: "${forbiddenTitle}", namun ditemukan.`);
            }
        }
    }
    if (isPass) {
        passedCount++;
        console.log(`[PASS] [Uji #${i + 1}] ${tc.name}`);
        console.log(`       Risiko: ${res.riskLevel} | Skor: ${res.score} | Temuan: ${res.findings.length} | URL: ${res.detectedUrls.length}`);
    }
    else {
        failedCount++;
        console.log(`[FAIL] [Uji #${i + 1}] ${tc.name}`);
        for (const r of failureReasons) {
            console.log(`       - ALASAN: ${r}`);
        }
        console.log(`       Temuan aktual:`, res.findings.map((f) => f.title));
        console.log(`       URL terdeteksi:`, res.detectedUrls);
    }
    console.log("----------------------------------------------------------------------");
}
console.log(`\nRINGKASAN HASIL: ${passedCount} LULUS, ${failedCount} GAGAL (Total: ${TEST_SUITE.length})`);
if (failedCount > 0) {
    process.exit(1);
}
else {
    console.log("\nSELURUH PENGUJIAN LOGIKA DETEKSI BERHASIL 100%!");
}
