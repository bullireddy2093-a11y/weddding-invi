// Server-only module: passcodes must NEVER be imported into Client Components.
if (typeof window !== "undefined") {
  throw new Error("lib/mock-data.ts is server-only and must not run in the browser.");
}

export type CeremonyType = "haldi" | "sangeet" | "muhurtham" | "reception";

export interface Couple {
  bride: string;
  groom: string;
  monogram: string;
}

export interface Ceremony {
  id: string;
  type?: CeremonyType;
  title: string;
  date?: string;
  time?: string;
  venue?: string;
  address?: string;
  dressCode?: string;
}

export interface GuestFile {
  id: string;
  title: string;
  description?: string;
  /** Filename inside private server-only storage (NOT /public) */
  storageKey?: string;
  fileUrl: string;
  mimeType: string;
  ceremonyId: string;
  /** Optional Layer 2 VIP passcode for sensitive guest documents */
  vipPasscode?: string;
}

export type PublicGuestFile = Omit<GuestFile, "vipPasscode" | "storageKey"> & {
  requiresVip: boolean;
  isUnlocked: boolean;
};

export interface Group {
  id: string;
  label: string;
  /** Layer 1 invitation passcode (server-only, never sent to client) */
  passcode: string;
  /** Optional Layer 2 VIP passcode (server-only, never sent to client) */
  vipPasscode?: string;
  allowedCeremonyIds: string[];
}

export interface SanitizedSessionView {
  couple: Couple;
  groupId: string;
  groupLabel: string;
  hasVipLayer: boolean;
  ceremonies: Ceremony[];
  files: PublicGuestFile[];
}

// ---------------------------------------------------------------------------
// Single test entry (no additional seed, sample, or mock data)
// ---------------------------------------------------------------------------

export const COUPLE: Couple = {
  bride: "Bride",
  groom: "Groom",
  monogram: "B & G",
};

export const CEREMONIES: Ceremony[] = [
  {
    id: "muhurtham",
    title: "Muhurtham",
    date: "Date to be announced",
    venue: "Venue to be announced",
  },
];

export const GROUPS: Group[] = [
  {
    id: "family-2026",
    label: "Family",
    passcode: "FAMILY2026",
    allowedCeremonyIds: ["muhurtham"],
  },
];

export const GUEST_FILES: GuestFile[] = [];

export function getPublicCouple(): Couple {
  return { ...COUPLE };
}

export function findGroupById(groupId: string): Group | undefined {
  return GROUPS.find((g) => g.id === groupId);
}

export function findGuestFileById(fileId: string): GuestFile | undefined {
  return GUEST_FILES.find((f) => f.id === fileId);
}

export function getSanitizedSessionView(
  groupId: string,
  unlockedFileIds: string[] = []
): SanitizedSessionView | null {
  const group = findGroupById(groupId);
  if (!group) return null;

  const allowedSet = new Set(group.allowedCeremonyIds);
  const unlockedSet = new Set(unlockedFileIds);
  const ceremonies = CEREMONIES.filter((c) => allowedSet.has(c.id));
  const files: PublicGuestFile[] = GUEST_FILES.filter((f) => allowedSet.has(f.ceremonyId)).map(
    (file) => {
      const requiresVip = Boolean(file.vipPasscode || group.vipPasscode);
      return {
        id: file.id,
        title: file.title,
        description: file.description,
        fileUrl: `/api/files/${encodeURIComponent(file.id)}`,
        mimeType: file.mimeType,
        ceremonyId: file.ceremonyId,
        requiresVip,
        isUnlocked: !requiresVip || unlockedSet.has(file.id),
      };
    }
  );

  return {
    couple: getPublicCouple(),
    groupId: group.id,
    groupLabel: group.label,
    hasVipLayer: Boolean(group.vipPasscode),
    ceremonies,
    files,
  };
}
