"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeSingleUrl = analyzeSingleUrl;
exports.analyzeSuspiciousText = analyzeSuspiciousText;
const rules_1 = require("@/data/rules");
// Regex pencari URL dasar
const RAW_URL_REGEX = /(?:https?:\/\/|www\.)[^\s<>"'{}|\\^`]+|(?:[a-zA-Z0-9-]+\.)+(?:com|id|xyz|top|org|net|info|online|site|club|live|me|ly|gd|at)(?:\/[^\s<>"'{}|\\^`]*)?/gi;
// Tanda baca yang harus dibersihkan dari ujung URL
function cleanUrl(rawUrl) {
    let cleaned = rawUrl.trim();
    // Bersihkan tanda kurung, titik, koma, tanda petik, tanda seru di akhir URL
    cleaned = cleaned.replace(/[.,;:!?)\]}"'>]+$/, "");
    return cleaned;
}
// Analisis Pola Tautan Spesifik Tanpa Label Samar
function analyzeSingleUrl(url, claimedEntitiesInText = []) {
    const cleaned = cleanUrl(url);
    // Ambil hostname/domain
    let hostname = cleaned.toLowerCase();
    try {
        if (!hostname.startsWith("http://") && !hostname.startsWith("https://")) {
            hostname = "http://" + hostname;
        }
        const parsed = new URL(hostname);
        hostname = parsed.hostname;
    }
    catch {
        // Fallback ekstraksi hostname manual
        hostname = hostname.replace(/^https?:\/\//, "").split("/")[0].split(":")[0];
    }
    // 1. IP Address
    const isIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
    if (isIp) {
        return {
            url: cleaned,
            domain: hostname,
            isSuspicious: true,
            severity: "danger",
            label: "Alamat IP Langsung",
            reason: "Tautan menggunakan deretan angka IP tanpa nama domain resmi, sering dipakai untuk mengelabui filter keamanan.",
        };
    }
    // 2. Punycode (Karakter Menyerupai / Homoglyph)
    if (hostname.includes("xn--")) {
        return {
            url: cleaned,
            domain: hostname,
            isSuspicious: true,
            severity: "danger",
            label: "Karakter Menyerupai (Punycode)",
            reason: "Domain menggunakan karakter Unicode/Punycode yang menyerupai huruf asli untuk memanipulasi tampilan nama situs.",
        };
    }
    // 3. Link Shortener
    const shortenerDomains = [
        "bit.ly",
        "s.id",
        "tinyurl.com",
        "tiny.cc",
        "cutt.ly",
        "is.gd",
        "shorturl.at",
        "rebrand.ly",
        "linktr.ee",
        "t.co",
    ];
    if (shortenerDomains.some((s) => hostname === s || hostname.endsWith("." + s))) {
        return {
            url: cleaned,
            domain: hostname,
            isSuspicious: true,
            severity: "warning",
            label: "Tautan Pemendek (Link Shortener)",
            reason: "Tautan pemendek menyembunyikan alamat tujuan asli sehingga tujuan akhir tidak dapat diverifikasi secara transparan.",
        };
    }
    // 4. Pengalihan Percakapan Pribadi (Chat App)
    const chatDomains = ["wa.me", "api.whatsapp.com", "chat.whatsapp.com", "t.me", "telegram.me"];
    if (chatDomains.some((c) => hostname === c || hostname.endsWith("." + c))) {
        return {
            url: cleaned,
            domain: hostname,
            isSuspicious: true,
            severity: "warning",
            label: "Pengalihan Chat Pribadi",
            reason: "Komunikasi dialihkan ke nomor pesan instan pribadi di luar portal atau email resmi perusahaan.",
        };
    }
    // 5. TLD Berbahaya / Tidak Lazim untuk Organisasi Resmi
    const suspiciousTlds = [".xyz", ".top", ".club", ".live", ".online", ".site", ".click", ".tk", ".ml", ".ga", ".cf", ".gq"];
    if (suspiciousTlds.some((tld) => hostname.endsWith(tld))) {
        return {
            url: cleaned,
            domain: hostname,
            isSuspicious: true,
            severity: "danger",
            label: "Ekstensi Domain Tidak Lazim",
            reason: `Situs menggunakan ekstensi berbiaya murah (${hostname.slice(hostname.lastIndexOf("."))}) yang sangat jarang dipakai instansi resmi.`,
        };
    }
    // 6. Subdomain Berlebihan (Multi-level Subdomain > 3 titik)
    const parts = hostname.split(".");
    if (parts.length > 4 && !hostname.endsWith(".co.id") && !hostname.endsWith(".go.id")) {
        return {
            url: cleaned,
            domain: hostname,
            isSuspicious: true,
            severity: "warning",
            label: "Subdomain Berlebihan",
            reason: "Domain memiliki struktur subdomain bertingkat yang tidak lazim, biasa digunakan untuk menyamarkan nama asli.",
        };
    }
    // 7. Domain Typosquatting / Tiruan Merek Populer (contoh: pertamina-bumn, bca-dana, dll.)
    const knownBrands = ["pertamina", "bca", "kemendikbud", "kemensos", "pln", "telkom", "mandiri", "bri", "bni"];
    for (const brand of knownBrands) {
        if (hostname.includes(brand)) {
            // Periksa apakah ini domain resmi merek tersebut
            const isOfficial = hostname === `${brand}.co.id` ||
                hostname.endsWith(`.${brand}.co.id`) ||
                hostname === `${brand}.com` ||
                hostname.endsWith(`.${brand}.com`) ||
                hostname === `${brand}.go.id` ||
                hostname.endsWith(`.${brand}.go.id`);
            if (!isOfficial) {
                return {
                    url: cleaned,
                    domain: hostname,
                    isSuspicious: true,
                    severity: "danger",
                    label: "Indikasi Domain Tiruan (Typosquatting)",
                    reason: `Nama domain menyematkan kata '${brand}' namun bukan domain resmi entitas tersebut (${hostname}).`,
                };
            }
        }
    }
    // 8. Tautan Netral / Resmi / Tanpa Sinyal Mencurigakan
    return {
        url: cleaned,
        domain: hostname,
        isSuspicious: false,
        label: "Netral",
        reason: "Tidak ada pola mencurigakan pada domain. Tetap verifikasi lewat kanal resmi.",
    };
}
// Penanda Negasi dan Konteks Peringatan
const NEGATION_WARNING_MARKERS = [
    "tidak pernah",
    "tidak akan",
    "tidak bekerjasama",
    "tidak memungut",
    "tidak dikenakan",
    "tidak ada",
    "tidak",
    "bukan",
    "tanpa",
    "jangan",
    "waspada",
    "hati-hati",
    "mengimbau",
    "menghimbau",
    "dilarang",
    "waspadai",
    "hindari",
    "penipuan",
];
// Pemecah teks menjadi klausa dengan batasan tanda baca klausa (, ; - dan kata sambung klausa)
function splitIntoClauses(sentence, sentenceOffset) {
    const clauseDelimiters = /[,;\n\r]|(?:\s+(?:tetapi|namun|sedangkan|melainkan)\s+)/i;
    const rawParts = sentence.split(clauseDelimiters);
    const clauses = [];
    let currentPos = 0;
    for (const part of rawParts) {
        const partTrimmed = part.trim();
        if (partTrimmed) {
            const partStart = sentence.indexOf(part, currentPos);
            const partEnd = partStart + part.length;
            currentPos = partEnd;
            const lower = partTrimmed.toLowerCase();
            // Periksa apakah klausa ini memuat penanda negasi/peringatan
            const isNegated = NEGATION_WARNING_MARKERS.some((marker) => {
                const idx = lower.indexOf(marker);
                if (idx === -1)
                    return false;
                // Pastikan boundary kata agar tidak salah cocok
                return true;
            });
            clauses.push({
                text: sentence.slice(partStart, partEnd),
                start: sentenceOffset + partStart,
                end: sentenceOffset + partEnd,
                isNegatedOrWarning: isNegated,
            });
        }
    }
    return clauses;
}
// Memeriksa apakah suatu span berada dalam lingkup negasi atau peringatan
function checkSpanNegation(spanStart, spanEnd, fullText) {
    // 1. Tentukan batas kalimat (diakhiri titik, tanda seru, tanda tanya, atau baris baru ganda)
    let sentenceStart = 0;
    for (let i = spanStart - 1; i >= 0; i--) {
        const ch = fullText[i];
        if (ch === "." || ch === "!" || ch === "?" || ch === "\n") {
            sentenceStart = i + 1;
            break;
        }
    }
    let sentenceEnd = fullText.length;
    for (let i = spanEnd; i < fullText.length; i++) {
        const ch = fullText[i];
        if (ch === "." || ch === "!" || ch === "?" || ch === "\n") {
            sentenceEnd = i;
            break;
        }
    }
    const sentenceText = fullText.slice(sentenceStart, sentenceEnd);
    const offsetInSentence = spanStart - sentenceStart;
    // 2. Ambil teks sebelum frasa di dalam kalimat yang sama (hingga 100 karakter ke belakang)
    const prefixInSentence = sentenceText.slice(0, offsetInSentence).toLowerCase();
    for (const marker of NEGATION_WARNING_MARKERS) {
        const mIdx = prefixInSentence.lastIndexOf(marker);
        if (mIdx !== -1) {
            // Periksa apakah antara penanda negasi dan frasa ada pemutus klausa keras (seperti tetapi, namun)
            const intermediate = prefixInSentence.slice(mIdx + marker.length);
            const hasClausalBreak = /(?:tetapi|namun|sedangkan|melainkan)/i.test(intermediate);
            if (!hasClausalBreak) {
                return { isNegated: true, marker };
            }
        }
    }
    // 3. Periksa juga apakah frasa didahului penanda dalam klausa yang sama
    return { isNegated: false };
}
// Analisis Utama
function analyzeSuspiciousText(rawText, category) {
    const trimmed = rawText.trim();
    if (!trimmed) {
        return {
            riskLevel: "safe",
            riskTitle: "Belum Ada Teks yang Dianalisis",
            riskSummary: "Tempel teks pengumuman untuk memulai analisis risiko.",
            score: 0,
            spans: [],
            findings: [],
            detectedUrls: [],
            urlAnalyses: [],
            category,
        };
    }
    const textLower = trimmed.toLowerCase();
    const rawSpans = [];
    const findingsMap = new Map();
    const detectedUrls = [];
    const urlAnalyses = [];
    // 1. Ekstraksi dan Analisis Pola Tautan dengan Pembersihan Tanda Baca
    const rawUrlMatches = trimmed.match(RAW_URL_REGEX);
    if (rawUrlMatches) {
        for (const rawUrl of rawUrlMatches) {
            const cleaned = cleanUrl(rawUrl);
            if (cleaned && !detectedUrls.includes(cleaned)) {
                detectedUrls.push(cleaned);
                const urlAnalysis = analyzeSingleUrl(cleaned);
                urlAnalyses.push(urlAnalysis);
                // Jika URL mencurigakan (shortener, typosquatting, ekstensi aneh, atau chat pribadi)
                if (urlAnalysis.isSuspicious) {
                    const ruleId = urlAnalysis.severity === "danger"
                        ? "url_suspicious_domain"
                        : urlAnalysis.label.includes("Shortener")
                            ? "url_shortener"
                            : "url_chat_app";
                    const matchingRule = rules_1.DETECTION_RULES.find((r) => r.id === ruleId) || {
                        id: ruleId,
                        category: "url_pattern",
                        severity: urlAnalysis.severity || "warning",
                        keywords: [cleaned],
                        title: urlAnalysis.label,
                        reason: urlAnalysis.reason,
                        recommendation: "Verifikasi domain tujuan melalui situs resmi institusi terkait.",
                    };
                    // Temukan lokasi span URL di teks asli
                    const urlIndex = trimmed.indexOf(rawUrl);
                    if (urlIndex !== -1) {
                        rawSpans.push({
                            start: urlIndex,
                            end: urlIndex + cleaned.length,
                            text: cleaned,
                            rule: matchingRule,
                        });
                    }
                    if (!findingsMap.has(matchingRule.id)) {
                        findingsMap.set(matchingRule.id, {
                            ruleId: matchingRule.id,
                            category: matchingRule.category,
                            severity: matchingRule.severity,
                            title: matchingRule.title,
                            matchedText: cleaned,
                            reason: urlAnalysis.reason,
                            recommendation: matchingRule.recommendation,
                        });
                    }
                }
            }
        }
    }
    // 2. Pencocokan Aturan Deteksi Frasa Teks dengan Penanganan Negasi
    for (const rule of rules_1.DETECTION_RULES) {
        // Lewati aturan berbasis URL karena sudah dianalisis khusus di atas
        if (rule.category === "url_pattern") {
            continue;
        }
        for (const keyword of rule.keywords) {
            const kwLower = keyword.toLowerCase();
            let searchIndex = 0;
            while ((searchIndex = textLower.indexOf(kwLower, searchIndex)) !== -1) {
                const start = searchIndex;
                const end = searchIndex + kwLower.length;
                const matchedText = trimmed.slice(start, end);
                // Evaluasi Negasi dan Lingkup Peringatan pada Kalimat/Klausa
                const negationCheck = checkSpanNegation(start, end, trimmed);
                if (!negationCheck.isNegated) {
                    // Hanya tambahkan jika TIDAK dinegasikan
                    const hasOverlap = rawSpans.some((s) => Math.max(s.start, start) < Math.min(s.end, end));
                    if (!hasOverlap) {
                        rawSpans.push({
                            start,
                            end,
                            text: matchedText,
                            rule,
                        });
                    }
                    if (!findingsMap.has(rule.id)) {
                        findingsMap.set(rule.id, {
                            ruleId: rule.id,
                            category: rule.category,
                            severity: rule.severity,
                            title: rule.title,
                            matchedText,
                            reason: rule.reason,
                            recommendation: rule.recommendation,
                        });
                    }
                }
                searchIndex += kwLower.length;
            }
        }
    }
    // Urutkan span teks berdasarkan posisi kemunculannya
    rawSpans.sort((a, b) => a.start - b.start);
    const findings = Array.from(findingsMap.values());
    // 3. Kalkulasi Skor dan Status Risiko Berdasarkan Bukti Nyata Terkumpul
    let dangerCount = 0;
    let warningCount = 0;
    for (const finding of findings) {
        if (finding.severity === "danger") {
            dangerCount += 1;
        }
        else {
            warningCount += 1;
        }
    }
    // Aturan Tingkat Risiko:
    // - "Berbahaya": Memerlukan sinyal serius aktif (dangerCount >= 1).
    // - "Hati-hati": Satu atau beberapa sinyal peringatan (warningCount >= 1 dan dangerCount === 0).
    // - "Tidak ditemukan tanda bahaya": Jika tidak ada sinyal bahaya serius maupun peringatan.
    let riskLevel = "safe";
    let riskTitle = "Tidak Ditemukan Tanda Bahaya";
    let riskSummary = "Pola umum penipuan seperti permintaan biaya, kode OTP, atau tautan mencurigakan tidak terdeteksi pada teks ini. Tetap verifikasi keabsahan pesan lewat kanal resmi karena hasil ini bukan jaminan mutlak.";
    let score = 5;
    if (dangerCount >= 1) {
        riskLevel = "danger";
        riskTitle = "Berbahaya: Terindikasi Pola Penipuan";
        riskSummary = `Ditemukan ${dangerCount} indikator bahaya serius aktif (seperti permintaan biaya atau tautan manipulatif). Sangat disarankan untuk TIDAK melakukan transfer atau membagikan data.`;
        score = Math.min(100, 70 + dangerCount * 15 + warningCount * 5);
    }
    else if (warningCount >= 1) {
        riskLevel = "warning";
        riskTitle = "Hati-hati: Ditemukan Indikator Perlu Verifikasi";
        riskSummary = `Terdapat ${warningCount} indikator kewaspadaan (seperti pengalihan chat pribadi, tautan singkat, atau desakan waktu). Selalu cek keabsahan informasi melalui kanal resmi.`;
        score = Math.min(55, 30 + warningCount * 12);
    }
    return {
        riskLevel,
        riskTitle,
        riskSummary,
        score,
        spans: rawSpans,
        findings,
        detectedUrls,
        urlAnalyses,
        category,
    };
}
