import { NextRequest, NextResponse } from "next/server";
import {
  GOOGLE_SESSION_COOKIE,
  isGoogleOAuthConfigured,
  verifySessionCookie,
} from "@/lib/googleAuthSession";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(GOOGLE_SESSION_COOKIE)?.value;
  const user = verifySessionCookie(token);

  return NextResponse.json(
    {
      user,
      googleConfigured: isGoogleOAuthConfigured(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
