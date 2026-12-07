import assert from "node:assert";
import {
  createOAuthState,
  verifyOAuthState,
  signSessionCookie,
  verifySessionCookie,
  sanitizeRedirectTab,
  isGoogleOAuthConfigured,
} from "../src/lib/googleAuthSession";

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  console.log(`  [PASS] ${name}`);
  passed++;
}

console.log("\n=== Uji Helper Sesi & CSRF Google OAuth ===");

check("isGoogleOAuthConfigured bernilai false saat env belum diisi", () => {
  delete process.env.GOOGLE_CLIENT_ID;
  delete process.env.GOOGLE_CLIENT_SECRET;
  assert.strictEqual(isGoogleOAuthConfigured(), false);
});

process.env.GOOGLE_CLIENT_ID = "test-client-id";
process.env.GOOGLE_CLIENT_SECRET = "test-client-secret";
process.env.AUTH_SECRET = "test-signing-secret";

check("isGoogleOAuthConfigured bernilai true saat client id & secret ada", () => {
  assert.strictEqual(isGoogleOAuthConfigured(), true);
});

check("sanitizeRedirectTab menerima tab valid & menolak input aneh", () => {
  assert.strictEqual(sanitizeRedirectTab("modus-dictionary"), "modus-dictionary");
  assert.strictEqual(sanitizeRedirectTab("history"), "history");
  assert.strictEqual(sanitizeRedirectTab("https://evil.com"), "quick-checker");
  assert.strictEqual(sanitizeRedirectTab(null), "quick-checker");
});

check("createOAuthState & verifyOAuthState lolos untuk state cocok", () => {
  const { stateToken, cookieValue } = createOAuthState("modus-dictionary");
  const res = verifyOAuthState(cookieValue, stateToken);
  assert.strictEqual(res.valid, true);
  assert.strictEqual(res.next, "modus-dictionary");
});

check("verifyOAuthState menolak state palsu / mismatch", () => {
  const { cookieValue } = createOAuthState("history");
  const res = verifyOAuthState(cookieValue, "forged-state");
  assert.strictEqual(res.valid, false);
});

check("signSessionCookie & verifySessionCookie menyimpan profil Google dengan benar", () => {
  const token = signSessionCookie({
    id: "google-12345",
    name: "Naufal Aziz",
    email: "naufal@gmail.com",
    avatarUrl: "https://lh3.googleusercontent.com/a/test",
    isGuest: false,
    isEmailVerified: true,
    authProvider: "google",
  });
  const decoded = verifySessionCookie(token);
  assert.ok(decoded);
  assert.strictEqual(decoded.id, "google-12345");
  assert.strictEqual(decoded.email, "naufal@gmail.com");
  assert.strictEqual(decoded.authProvider, "google");
});

check("verifySessionCookie menolak token yang diubah signature-nya", () => {
  const token = signSessionCookie({
    id: "google-12345",
    name: "Naufal Aziz",
    email: "naufal@gmail.com",
    isGuest: false,
    authProvider: "google",
  });
  const tampered = token.slice(0, -4) + "AAAA";
  assert.strictEqual(verifySessionCookie(tampered), null);
});

check("verifySessionCookie menolak token yang sudah kedaluwarsa", () => {
  const expired = signSessionCookie(
    {
      id: "google-12345",
      name: "Naufal Aziz",
      email: "naufal@gmail.com",
      isGuest: false,
      authProvider: "google",
    },
    -10
  );
  assert.strictEqual(verifySessionCookie(expired), null);
});

console.log(`\nHASIL: ${passed} lulus, 0 gagal.`);
