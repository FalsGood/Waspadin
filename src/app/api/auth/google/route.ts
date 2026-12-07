import { NextRequest, NextResponse } from "next/server";
import {
  GOOGLE_STATE_COOKIE,
  createOAuthState,
  getAppOrigin,
  isGoogleOAuthConfigured,
  sanitizeRedirectTab,
} from "@/lib/googleAuthSession";

export async function GET(request: NextRequest) {
  const origin = getAppOrigin(request);

  if (!isGoogleOAuthConfigured()) {
    return NextResponse.redirect(`${origin}/?auth_error=not_configured`);
  }

  const nextParam = request.nextUrl.searchParams.get("next");
  const nextTab = sanitizeRedirectTab(nextParam);

  // Pastikan cookie OAuth state selalu dibuat di domain yang sama dengan redirect_uri callback
  const rawForwardedHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    request.nextUrl.host;
  const currentHost = rawForwardedHost.split(",")[0].trim().toLowerCase();
  const targetHost = new URL(origin).host.toLowerCase();

  if (currentHost && targetHost && currentHost !== targetHost) {
    const canonicalStartUrl = new URL("/api/auth/google", origin);
    canonicalStartUrl.searchParams.set("next", nextTab);
    const hopResponse = NextResponse.redirect(canonicalStartUrl.toString());
    hopResponse.headers.set("Cache-Control", "no-store");
    return hopResponse;
  }

  const { stateToken, cookieValue } = createOAuthState(nextTab);

  const clientId = process.env.GOOGLE_CLIENT_ID!.trim();
  const redirectUri = `${origin}/api/auth/google/callback`;

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", stateToken);
  authUrl.searchParams.set("prompt", "select_account");
  authUrl.searchParams.set("access_type", "online");

  const response = NextResponse.redirect(authUrl.toString());
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set(GOOGLE_STATE_COOKIE, cookieValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600,
  });

  return response;
}
