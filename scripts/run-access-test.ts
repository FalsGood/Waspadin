/**
 * Skrip pengujian kontrol akses dan data artikel Waspadin.
 *
 * Menguji:
 * 1. PUBLIC_ROUTES berisi semua halaman publik yang diharapkan.
 * 2. Halaman wajib-login TIDAK ada di PUBLIC_ROUTES.
 * 3. REQUIRE_LOGIN = true.
 * 4. Simulasi akses dengan requireLogin = false dan true.
 * 5. PUBLIC_NAV_ITEMS & LOGGED_IN_NAV_ITEMS.
 * 6. Data artikel dimuat sepenuhnya dari src/data/artikel-waspadin.json:
 *    - Total 20 artikel (9 "Lowongan Kerja", 11 "Penipuan").
 *    - Setiap artikel memiliki judul, ringkasan, sumber, jenis_sumber, dan url valid.
 *    - URL dan domain singkat (via getValidArticleSource) sama persis dengan berkas JSON.
 *    - Tidak ada artikel di luar berkas JSON.
 * 7. Pratinjau 3 artikel di Landing memprioritaskan jenis_sumber "Instansi resmi".
 */

import { REQUIRE_LOGIN, PUBLIC_ROUTES } from "../src/config/auth";
import { PUBLIC_NAV_ITEMS, LOGGED_IN_NAV_ITEMS } from "../src/types/navigation";
import { ARTICLES_DATA, getValidArticleSource } from "../src/data/articles";
import rawArtikelJson from "../src/data/artikel-waspadin.json";

type NavigationTab =
  | "landing"
  | "quick-checker"
  | "modus-dictionary"
  | "emergency-help"
  | "articles"
  | "history"
  | "auth";

let passed = 0;
let failed = 0;

function assert(description: string, condition: boolean, detail?: string) {
  if (condition) {
    console.log(`  [PASS] ${description}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${description}${detail ? " -- " + detail : ""}`);
    failed++;
  }
}

function header(title: string) {
  console.log(`\n=== ${title} ===`);
}

// ---- 1. PUBLIC_ROUTES ----
header("1. PUBLIC_ROUTES - isi yang diharapkan");
const EXPECTED_PUBLIC: NavigationTab[] = ["landing", "auth", "emergency-help", "articles"];
for (const route of EXPECTED_PUBLIC) {
  assert(
    `PUBLIC_ROUTES mengandung "${route}"`,
    PUBLIC_ROUTES.includes(route),
    `Nilai saat ini: [${PUBLIC_ROUTES.join(", ")}]`
  );
}

header("2. PUBLIC_ROUTES - tidak mengandung halaman wajib-login");
const MUST_BE_PROTECTED: NavigationTab[] = ["quick-checker", "modus-dictionary", "history"];
for (const route of MUST_BE_PROTECTED) {
  assert(
    `PUBLIC_ROUTES tidak mengandung "${route}"`,
    !PUBLIC_ROUTES.includes(route),
    `"${route}" seharusnya memerlukan login`
  );
}

header("3. REQUIRE_LOGIN - nilainya true (mode produksi)");
assert("REQUIRE_LOGIN bernilai true", REQUIRE_LOGIN === true);

header("4-6. Simulasi akses berdasarkan status login & requireLogin");
const ALL_TABS: NavigationTab[] = [
  "landing", "quick-checker", "modus-dictionary",
  "emergency-help", "articles", "history", "auth",
];
const simulateAccess = (tab: NavigationTab, requireLogin: boolean, isAuthenticated: boolean) => {
  const isPublicAllowed = PUBLIC_ROUTES.includes(tab);
  if (requireLogin && !isAuthenticated && !isPublicAllowed) {
    return "redirect-to-auth";
  }
  return "allowed";
};

for (const tab of ALL_TABS) {
  assert(
    `requireLogin=false: tab "${tab}" dapat dibuka tamu`,
    simulateAccess(tab, false, false) === "allowed"
  );
}
for (const tab of ALL_TABS) {
  const expected = PUBLIC_ROUTES.includes(tab) ? "allowed" : "redirect-to-auth";
  assert(
    `requireLogin=true, tamu: tab "${tab}" -> ${expected}`,
    simulateAccess(tab, true, false) === expected
  );
}
for (const tab of ALL_TABS) {
  assert(
    `requireLogin=true, login: tab "${tab}" dapat dibuka`,
    simulateAccess(tab, true, true) === "allowed"
  );
}

header("7-9. Navigasi PUBLIC_NAV_ITEMS & LOGGED_IN_NAV_ITEMS");
const pubIds = PUBLIC_NAV_ITEMS.map((n) => n.id);
assert(`PUBLIC_NAV_ITEMS mengandung "articles"`, pubIds.includes("articles"));
assert(`PUBLIC_NAV_ITEMS mengandung "emergency-help"`, pubIds.includes("emergency-help"));
assert(`PUBLIC_NAV_ITEMS mengandung "auth"`, pubIds.includes("auth"));
assert(
  `Semua item PUBLIC_NAV_ITEMS tidak memerlukan auth`,
  PUBLIC_NAV_ITEMS.every((n) => !n.requiresAuth)
);

const articlesNavItem = LOGGED_IN_NAV_ITEMS.find((n) => n.id === "articles");
assert(`articles ditemukan di LOGGED_IN_NAV_ITEMS`, !!articlesNavItem);
if (articlesNavItem) {
  assert(
    `articles di LOGGED_IN_NAV_ITEMS memiliki requiresAuth: false`,
    articlesNavItem.requiresAuth === false
  );
}

header("10. Data artikel dari artikel-waspadin.json (20 artikel: 9 Loker, 11 Penipuan)");
assert(
  `Jumlah ARTICLES_DATA sama persis dengan berkas JSON (${rawArtikelJson.artikel.length})`,
  ARTICLES_DATA.length === 20 && ARTICLES_DATA.length === rawArtikelJson.artikel.length,
  `ARTICLES_DATA=${ARTICLES_DATA.length}, JSON=${rawArtikelJson.artikel.length}`
);

const lokerCount = ARTICLES_DATA.filter((a) => a.kategori === "Lowongan Kerja").length;
const penipuanCount = ARTICLES_DATA.filter((a) => a.kategori === "Penipuan").length;
assert(`Jumlah kategori "Lowongan Kerja" = 9`, lokerCount === 9, `Ditemukan: ${lokerCount}`);
assert(`Jumlah kategori "Penipuan" = 11`, penipuanCount === 11, `Ditemukan: ${penipuanCount}`);

header("11. Kecocokan 1:1 setiap artikel, URL sumber, dan domain singkat");
const jsonIds = new Set(rawArtikelJson.artikel.map((a) => a.id));
assert(
  `Tidak ada artikel di ARTICLES_DATA yang tidak ada di berkas JSON`,
  ARTICLES_DATA.every((a) => jsonIds.has(a.id))
);

for (const jsonArt of rawArtikelJson.artikel) {
  const loaded = ARTICLES_DATA.find((a) => a.id === jsonArt.id);
  assert(
    `Artikel id=${jsonArt.id} ada dan judul/sumber/jenis_sumber cocok`,
    !!loaded &&
      loaded.judul === jsonArt.judul &&
      loaded.sumber === jsonArt.sumber &&
      loaded.jenis_sumber === jsonArt.jenis_sumber
  );
  const source = getValidArticleSource(loaded?.url, loaded?.id);
  assert(
    `Artikel id=${jsonArt.id} memiliki href valid sama persis dengan url JSON`,
    !!source && source.validUrl === jsonArt.url,
    `Expected: ${jsonArt.url}, Got: ${source?.validUrl}`
  );
}

const metroSource = getValidArticleSource(ARTICLES_DATA[0].url, ARTICLES_DATA[0].id);
assert(
  `Domain singkat artikel #1 adalah "metrotvnews.com"`,
  metroSource?.domain === "metrotvnews.com",
  `Got: ${metroSource?.domain}`
);

assert(
  `getValidArticleSource menolak URL kosong & non-http(s)`,
  getValidArticleSource("") === null &&
    getValidArticleSource("javascript:alert(1)") === null &&
    getValidArticleSource("ftp://example.com") === null
);

header("12. Pratinjau 3 artikel di Landing memprioritaskan Instansi resmi");
const official = ARTICLES_DATA.filter((a) => a.jenis_sumber === "Instansi resmi");
const rest = ARTICLES_DATA.filter((a) => a.jenis_sumber !== "Instansi resmi");
const previewArticles = [...official, ...rest].slice(0, 3);
assert(`Pratinjau berjumlah 3 artikel`, previewArticles.length === 3);
assert(
  `Semua 3 artikel pratinjau berjenis "Instansi resmi"`,
  previewArticles.every((a) => a.jenis_sumber === "Instansi resmi")
);

console.log(`\n${"=".repeat(50)}`);
console.log(`HASIL: ${passed} lulus, ${failed} gagal dari ${passed + failed} uji`);
if (failed === 0) {
  console.log("Semua uji kontrol akses dan artikel LULUS.");
} else {
  console.error(`${failed} uji GAGAL.`);
  process.exit(1);
}
