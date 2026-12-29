"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  SESSION_COOKIE_NAME,
  VIP_COOKIE_NAME,
  getServerSession,
  getSessionCookieOptions,
  getVipSession,
  signSessionToken,
  signVipToken,
  verifyLayer1Passcode,
  verifySecretCode,
} from "@/lib/auth";
import { findGroupById, findGuestFileById } from "@/lib/mock-data";

export interface UnlockActionState {
  status: "idle" | "error" | "success";
  message: string;
}

export interface VipUnlockActionState {
  status: "idle" | "error" | "success";
  message: string;
  fileId?: string;
}

export async function unlockWithPasscode(
  _prevState: UnlockActionState,
  formData: FormData
): Promise<UnlockActionState> {
  const rawCode = formData.get("passcode");

  if (typeof rawCode !== "string" || !rawCode.trim()) {
    return {
      status: "error",
      message: "Please enter the invitation passcode printed on your card.",
    };
  }

  const group = verifyLayer1Passcode(rawCode);

  if (!group) {
    return {
      status: "error",
      message:
        "We couldn't find an invitation for that code. Please check your spelling and try again.",
    };
  }

  const token = await signSessionToken({
    groupId: group.id,
    groupLabel: group.label,
    allowedCeremonyIds: group.allowedCeremonyIds,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());

  revalidatePath("/");

  return {
    status: "success",
    message: "Your royal invitation is unlocked.",
  };
}

export async function unlockVipFile(
  _prevState: VipUnlockActionState,
  formData: FormData
): Promise<VipUnlockActionState> {
  const session = await getServerSession();
  if (!session) {
    return {
      status: "error",
      message: "Please unlock your invitation first.",
    };
  }

  const fileId = formData.get("fileId");
  const rawVipCode = formData.get("vipPasscode");

  if (typeof fileId !== "string" || !fileId.trim()) {
    return { status: "error", message: "Document reference is missing." };
  }

  if (typeof rawVipCode !== "string" || !rawVipCode.trim()) {
    return { status: "error", message: "Please enter the VIP passcode." };
  }

  const file = findGuestFileById(fileId.trim());
  const group = findGroupById(session.groupId);

  if (!file || !group || !group.allowedCeremonyIds.includes(file.ceremonyId)) {
    return { status: "error", message: "Document is not available for this invitation." };
  }

  const expectedCode = file.vipPasscode ?? group.vipPasscode;
  if (!expectedCode) {
    return { status: "success", message: "Document ready to view.", fileId: file.id };
  }

  if (!verifySecretCode(rawVipCode, expectedCode)) {
    return {
      status: "error",
      message: "That VIP passcode didn't match. Please double-check and try again.",
      fileId: file.id,
    };
  }

  const existingVip = await getVipSession();
  const nextIds = new Set<string>(
    existingVip && existingVip.groupId === session.groupId ? existingVip.unlockedFileIds : []
  );
  nextIds.add(file.id);

  const vipToken = await signVipToken({
    groupId: session.groupId,
    unlockedFileIds: Array.from(nextIds),
  });

  const cookieStore = await cookies();
  cookieStore.set(VIP_COOKIE_NAME, vipToken, getSessionCookieOptions());

  revalidatePath("/");

  return {
    status: "success",
    message: "VIP document unlocked.",
    fileId: file.id,
  };
}

export async function lockInvitation(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  cookieStore.delete(VIP_COOKIE_NAME);
  revalidatePath("/");
}
