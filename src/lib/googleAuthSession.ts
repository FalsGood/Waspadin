import crypto from "crypto";
import type { NextRequest } from "next/server";
import type { UserProfile } from "@/types/history";
import type { NavigationTab } from "@/types/navigation";

export const GOOGLE_SESSION_COOKIE = "waspadin_google_session";
export const GOOGLE_STATE_COOKIE = "waspadin_google_oauth_state";

const ALLOWED_REDIRECT_TABS: NavigationTab[] = [
  "quick-checker",
  "modus-dictionary",
  "history",
  "articles",
  "emergency-help",
  "landing",
];

export function sanitizeRedirectTab(tab?: string | null): NavigationTab {
  if (tab && ALLOWED_REDIRECT_TABS.includes(tab as NavigationTab)) {
    return tab as NavigationTab;
  }
  return "quick-checker";
}

export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

function getSigningSecret(): string {
  const secret =
    process.env.AUTH_SECRET?.trim() || process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!secret) {
    throw new Error("AUTH_SECRET or GOOGLE_CLIENT_SECRET is not configured");
  }
  return secret;
}

export function getAppOrigin(request: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  return request.nextUrl.origin;
}

interface SignedSessionPayload {
  user: UserProfile;
  exp: number;
}

export function signSessionCookie(user: UserProfile, ttlSeconds = 60 * 60 * 24 * 7): string {
  const payload: SignedSessionPayload = {
    user,
    exp: Date.now() + ttlSeconds * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionCookie(token?: string | null): UserProfile | null {
  if (!token || !isGoogleOAuthConfigured()) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  try {
    const expectedSig = crypto
      .createHmac("sha256", getSigningSecret())
      .update(encoded)
      .digest("base64url");

    const bufA = Buffer.from(providedSig, "utf8");
    const bufB = Buffer.from(expectedSig, "utf8");
    if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SignedSessionPayload;

    if (!decoded?.user?.id || !decoded?.exp || Date.now() > decoded.exp) {
      return null;
    }

    return decoded.user;
  } catch {
    return null;
  }
}

interface OAuthStatePayload {
  nonce: string;
  next: NavigationTab;
}

export function createOAuthState(nextTab: NavigationTab): {
  stateToken: string;
  cookieValue: string;
} {
  const nonce = crypto.randomBytes(24).toString("hex");
  const payload: OAuthStatePayload = { nonce, next: nextTab };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  return {
    stateToken: nonce,
    cookieValue: `${encoded}.${sig}`,
  };
}

export function verifyOAuthState(
  cookieValue?: string | null,
  returnedState?: string | null
): { valid: boolean; next: NavigationTab } {
  if (!cookieValue || !returnedState) {
    return { valid: false, next: "quick-checker" };
  }

  const parts = cookieValue.split(".");
  if (parts.length !== 2) {
    return { valid: false, next: "quick-checker" };
  }

  const [encoded, providedSig] = parts;
  try {
    const expectedSig = crypto
      .createHmac("sha256", getSigningSecret())
      .update(encoded)
      .digest("base64url");

    const sigA = Buffer.from(providedSig, "utf8");
    const sigB = Buffer.from(expectedSig, "utf8");
    if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
      return { valid: false, next: "quick-checker" };
    }

    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as OAuthStatePayload;

    const nonceA = Buffer.from(payload.nonce || "", "utf8");
    const nonceB = Buffer.from(returnedState, "utf8");
    if (nonceA.length !== nonceB.length || !crypto.timingSafeEqual(nonceA, nonceB)) {
      return { valid: false, next: "quick-checker" };
    }

    return { valid: true, next: sanitizeRedirectTab(payload.next) };
  } catch {
    return { valid: false, next: "quick-checker" };
  }
}
