import { redirect } from "next/navigation";
import { PasscodeGate } from "@/components/gate";
import { PersonalisedInvitation } from "@/components/invitation";
import { getServerSession, getVipSession } from "@/lib/auth";
import { getPublicCouple, getSanitizedSessionView } from "@/lib/mock-data";

interface HomePageProps {
  searchParams: Promise<{ code?: string | string[]; error?: string | string[] }>;
}

export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const rawCode = Array.isArray(params.code) ? params.code[0] : params.code;
  const rawError = Array.isArray(params.error) ? params.error[0] : params.error;

  // Auto-unlock link support: /?code=FAMILY2026 verifies on the server & sets signed httpOnly cookie
  if (rawCode && rawCode.trim()) {
    redirect(`/api/unlock?code=${encodeURIComponent(rawCode.trim())}`);
  }

  const session = await getServerSession();

  if (session) {
    const vipSession = await getVipSession();
    const unlockedIds =
      vipSession && vipSession.groupId === session.groupId ? vipSession.unlockedFileIds : [];
    const sessionView = getSanitizedSessionView(session.groupId, unlockedIds);
    if (sessionView) {
      return <PersonalisedInvitation sessionView={sessionView} />;
    }
  }

  const initialError =
    rawError === "invalid"
      ? "We couldn't find an invitation for that code. Please check your link or enter your passcode below."
      : undefined;

  return <PasscodeGate couple={getPublicCouple()} initialError={initialError} />;
}
