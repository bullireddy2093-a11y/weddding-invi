import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession, getVipSession } from "@/lib/auth";
import { findGroupById, findGuestFileById } from "@/lib/mock-data";

// Private server-only storage root (outside /public so files are never directly reachable).
const PRIVATE_FILES_DIR = path.resolve(process.cwd(), "private-files");

interface RouteContext {
  params: Promise<{ fileId: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { fileId } = await context.params;
  const file = findGuestFileById(fileId);
  const group = findGroupById(session.groupId);

  if (!file || !group) {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }

  if (!group.allowedCeremonyIds.includes(file.ceremonyId)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const requiresVip = Boolean(file.vipPasscode || group.vipPasscode);
  if (requiresVip) {
    const vipSession = await getVipSession();
    const isUnlocked =
      vipSession &&
      vipSession.groupId === session.groupId &&
      vipSession.unlockedFileIds.includes(file.id);

    if (!isUnlocked) {
      return NextResponse.json({ error: "VIP passcode required" }, { status: 403 });
    }
  }

  if (!file.storageKey) {
    return NextResponse.json({ error: "File not uploaded yet" }, { status: 404 });
  }

  const safeName = path.basename(file.storageKey);
  const resolvedPath = path.resolve(PRIVATE_FILES_DIR, safeName);

  if (!resolvedPath.startsWith(PRIVATE_FILES_DIR + path.sep)) {
    return NextResponse.json({ error: "Invalid file path" }, { status: 400 });
  }

  try {
    const buffer = await readFile(resolvedPath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": file.mimeType || "application/pdf",
        "Content-Disposition": `inline; filename="${safeName.replace(/"/g, "")}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Document unavailable" }, { status: 404 });
  }
}
