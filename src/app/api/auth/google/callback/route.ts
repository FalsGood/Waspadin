import { NextRequest, NextResponse } from "next/server";
import {
  GOOGLE_SESSION_COOKIE,
  GOOGLE_STATE_COOKIE,
  getAppOrigin,
  isGoogleOAuthConfigured,
  signSessionCookie,
  verifyOAuthState,
} from "@/lib/googleAuthSession";
import type { UserProfile } from "@/types/history";

interface GoogleTokenResponse {
  access_token?: string;
  id_token?: string;
  error?: string;
}

interface GoogleUserInfoResponse {
  sub?: string;
  name?: string;
  email?: string;
  email_verified?: boolean;
  picture?: string;
}

export async function GET(request: NextRequest) {
  const origin = getAppOrigin(request);

  if (!isGoogleOAuthConfigured()) {
    return NextResponse.redirect(`${origin}/?auth_error=not_configured`);
  }

  const oauthError = request.nextUrl.searchParams.get("error");
  if (oauthError) {
    const res = NextResponse.redirect(`${origin}/?auth_error=cancelled`);
    res.cookies.delete(GOOGLE_STATE_COOKIE);
    return res;
  }

  const code = request.nextUrl.searchParams.get("code");
  const returnedState = request.nextUrl.searchParams.get("state");
  const stateCookie = request.cookies.get(GOOGLE_STATE_COOKIE)?.value;

  const stateCheck = verifyOAuthState(stateCookie, returnedState);
  if (!stateCheck.valid || !code) {
    const res = NextResponse.redirect(`${origin}/?auth_error=invalid_state`);
    res.cookies.delete(GOOGLE_STATE_COOKIE);
    return res;
  }

  try {
    const redirectUri = `${origin}/api/auth/google/callback`;
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!.trim(),
        client_secret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
      cache: "no-store",
    });

    if (!tokenRes.ok) {
      const res = NextResponse.redirect(`${origin}/?auth_error=token_exchange_failed`);
      res.cookies.delete(GOOGLE_STATE_COOKIE);
      return res;
    }

    const tokenData = (await tokenRes.json()) as GoogleTokenResponse;
    if (!tokenData.access_token) {
      const res = NextResponse.redirect(`${origin}/?auth_error=token_exchange_failed`);
      res.cookies.delete(GOOGLE_STATE_COOKIE);
      return res;
    }

    const userInfoRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
      cache: "no-store",
    });

    if (!userInfoRes.ok) {
      const res = NextResponse.redirect(`${origin}/?auth_error=userinfo_failed`);
      res.cookies.delete(GOOGLE_STATE_COOKIE);
      return res;
    }

    const profile = (await userInfoRes.json()) as GoogleUserInfoResponse;
    if (!profile.sub || !profile.email) {
      const res = NextResponse.redirect(`${origin}/?auth_error=userinfo_incomplete`);
      res.cookies.delete(GOOGLE_STATE_COOKIE);
      return res;
    }

    const googleUser: UserProfile = {
      id: `google-${profile.sub}`,
      name: profile.name?.trim() || profile.email.split("@")[0],
      email: profile.email,
      avatarUrl: profile.picture,
      isGuest: false,
      isEmailVerified: Boolean(profile.email_verified),
      authProvider: "google",
    };

    const signedSession = signSessionCookie(googleUser);
    const response = NextResponse.redirect(
      `${origin}/?tab=${encodeURIComponent(stateCheck.next)}`
    );

    response.headers.set("Cache-Control", "no-store");
    response.cookies.delete(GOOGLE_STATE_COOKIE);
    response.cookies.set(GOOGLE_SESSION_COOKIE, signedSession, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    const res = NextResponse.redirect(`${origin}/?auth_error=network_error`);
    res.cookies.delete(GOOGLE_STATE_COOKIE);
    return res;
  }
}
