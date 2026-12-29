import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  getSessionCookieOptions,
  signSessionToken,
  verifyLayer1Passcode,
} from "@/lib/auth";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code") ?? "";
  const group = verifyLayer1Passcode(code);

  if (!group) {
    const errorUrl = new URL("/", request.url);
    errorUrl.searchParams.set("error", "invalid");
    return NextResponse.redirect(errorUrl);
  }

  const token = await signSessionToken({
    groupId: group.id,
    groupLabel: group.label,
    allowedCeremonyIds: group.allowedCeremonyIds,
  });

  const successUrl = new URL("/", request.url);
  const response = NextResponse.redirect(successUrl);
  response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());

  return response;
}
