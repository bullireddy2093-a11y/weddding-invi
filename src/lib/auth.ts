import crypto from "node:crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { GROUPS, type Group } from "@/lib/mock-data";

if (typeof window !== "undefined") {
  throw new Error("lib/auth.ts is server-only and must not run in the browser.");
}

export const SESSION_COOKIE_NAME = "royal_invite_session";
export const VIP_COOKIE_NAME = "royal_invite_vip";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionPayload {
  groupId: string;
  groupLabel: string;
  allowedCeremonyIds: string[];
}

export interface VipSessionPayload {
  groupId: string;
  unlockedFileIds: string[];
}

function getSecretKey(): Uint8Array {
  const envSecret = process.env.INVITATION_SESSION_SECRET;
  if (envSecret && envSecret.length >= 16) {
    return new TextEncoder().encode(envSecret);
  }

  // Development fallback secret (never sent to client). Set INVITATION_SESSION_SECRET in production.
  const devFallback = "royal-wedding-local-dev-secret-change-in-production-2026";
  return new TextEncoder().encode(devFallback);
}

function timingSafeMatch(input: string, expected: string): boolean {
  const normalizedInput = input.trim().toUpperCase();
  const normalizedExpected = expected.trim().toUpperCase();

  const a = Buffer.from(normalizedInput, "utf8");
  const b = Buffer.from(normalizedExpected, "utf8");

  if (a.length !== b.length) {
    // Still perform a dummy comparison to avoid leaking length trivially
    crypto.timingSafeEqual(a, a);
    return false;
  }

  return crypto.timingSafeEqual(a, b);
}

export function verifyLayer1Passcode(rawCode: string): Group | null {
  if (!rawCode || typeof rawCode !== "string") return null;
  const trimmed = rawCode.trim();
  if (!trimmed) return null;

  for (const group of GROUPS) {
    if (timingSafeMatch(trimmed, group.passcode)) {
      return group;
    }
  }

  return null;
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({
    groupId: payload.groupId,
    groupLabel: payload.groupLabel,
    allowedCeremonyIds: payload.allowedCeremonyIds,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ["HS256"],
    });

    if (
      typeof payload.groupId !== "string" ||
      typeof payload.groupLabel !== "string" ||
      !Array.isArray(payload.allowedCeremonyIds)
    ) {
      return null;
    }

    return {
      groupId: payload.groupId,
      groupLabel: payload.groupLabel,
      allowedCeremonyIds: payload.allowedCeremonyIds.filter(
        (id): id is string => typeof id === "string"
      ),
    };
  } catch {
    return null;
  }
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export async function getServerSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function verifySecretCode(rawInput: string, expectedSecret: string): boolean {
  if (!rawInput || typeof rawInput !== "string") return false;
  return timingSafeMatch(rawInput, expectedSecret);
}

export async function signVipToken(payload: VipSessionPayload): Promise<string> {
  return new SignJWT({
    groupId: payload.groupId,
    unlockedFileIds: payload.unlockedFileIds,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSecretKey());
}

export async function verifyVipToken(token: string): Promise<VipSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ["HS256"],
    });

    if (typeof payload.groupId !== "string" || !Array.isArray(payload.unlockedFileIds)) {
      return null;
    }

    return {
      groupId: payload.groupId,
      unlockedFileIds: payload.unlockedFileIds.filter(
        (id): id is string => typeof id === "string"
      ),
    };
  } catch {
    return null;
  }
}

export async function getVipSession(): Promise<VipSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(VIP_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyVipToken(token);
}
