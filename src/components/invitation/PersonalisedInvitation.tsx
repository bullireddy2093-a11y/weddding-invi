"use client";

import { CalendarOff, FileText, Lock, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { lockInvitation } from "@/app/actions";
import { CeremonyCard } from "@/components/invitation/CeremonyCard";
import { ShareInviteButton } from "@/components/invitation/ShareInviteButton";
import { VipPdfModal } from "@/components/invitation/VipPdfModal";
import {
  CornerFiligree,
  JharokhaFrame,
  LotusDivider,
  ToranGarland,
} from "@/components/ornaments";
import type { PublicGuestFile, SanitizedSessionView } from "@/lib/mock-data";

interface PersonalisedInvitationProps {
  sessionView: SanitizedSessionView;
}

/**
 * Personalised invitation view rendered exclusively when a valid server-side
 * jose session cookie is present. Shows only ceremonies present in the data.
 */
export function PersonalisedInvitation({ sessionView }: PersonalisedInvitationProps) {
  const { couple, groupLabel, ceremonies, files } = sessionView;
  const [activeFile, setActiveFile] = useState<PublicGuestFile | null>(null);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Hanging marigold & jasmine toran garland */}
      <div className="sticky top-0 z-30 w-full">
        <ToranGarland />
      </div>

      {/* Desktop corner filigree mandalas */}
      <div className="pointer-events-none fixed inset-0 z-10 hidden lg:block">
        <CornerFiligree
          position="top-left"
          size={132}
          className="absolute left-3 top-[92px] opacity-65"
        />
        <CornerFiligree
          position="top-right"
          size={132}
          className="absolute right-3 top-[92px] opacity-65"
        />
        <CornerFiligree
          position="bottom-left"
          size={132}
          className="absolute bottom-3 left-3 opacity-65"
        />
        <CornerFiligree
          position="bottom-right"
          size={132}
          className="absolute bottom-3 right-3 opacity-65"
        />
      </div>

      <main className="relative z-20 mx-auto w-full max-w-5xl px-4 pb-20 pt-5 sm:px-8 lg:px-14">
        {/* Hero Greeting inside mobile-first royal header */}
        <motion.header
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/65 bg-[#FAF6EE]/95 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#58111A] shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C89B3C]" />
              {groupLabel} Invitation
            </span>

            <form action={lockInvitation}>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C89B3C]/55 bg-[#FAF6EE]/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#58111A]/85 transition hover:border-[#58111A] hover:bg-[#58111A] hover:text-[#FAF6EE]"
              >
                <Lock className="h-3 w-3" />
                Lock
              </button>
            </form>
          </div>

          <p className="font-script-royal mt-5 text-6xl leading-none text-[#58111A] sm:text-7xl">
            {couple.monogram}
          </p>

          <h1 className="font-serif-royal mt-3 text-4xl font-semibold tracking-tight text-[#231815] sm:text-5xl">
            {couple.bride}
            <span className="font-script-royal mx-2.5 text-4xl font-normal text-[#C89B3C] sm:text-5xl">
              &amp;
            </span>
            {couple.groom}
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#231815]/78 sm:text-base">
            With the blessings of our families, we warmly invite you to share in our wedding
            celebrations.
          </p>

          <LotusDivider className="mt-6" />
        </motion.header>

        {/* Ceremonies Section: only shows ceremonies present in the data */}
        <section aria-labelledby="ceremonies-heading" className="mb-14">
          <h2
            id="ceremonies-heading"
            className="font-serif-royal mb-7 text-center text-2xl font-semibold text-[#58111A] sm:text-3xl"
          >
            {ceremonies.length === 1 ? "Your Invited Ceremony" : "Your Wedding Celebrations"}
          </h2>

          {ceremonies.length > 0 ? (
            <div
              className={`grid grid-cols-1 gap-10 ${
                ceremonies.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-xl"
              }`}
            >
              {ceremonies.map((ceremony, index) => (
                <div key={ceremony.id} className="flex flex-col items-center">
                  <CeremonyCard ceremony={ceremony} couple={couple} index={index} />
                  {ceremonies.length === 1 && (
                    <LotusDivider className="mt-10 max-w-[300px]" />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <JharokhaFrame
              variant="ivory"
              className="max-w-lg"
              contentClassName="min-h-[300px] px-8 pb-10 pt-24"
            >
              <CalendarOff className="h-9 w-9 text-[#C89B3C]" />
              <h3 className="font-serif-royal mt-4 text-2xl font-semibold text-[#58111A]">
                Schedule Coming Soon
              </h3>
              <LotusDivider className="my-4 max-w-[200px]" />
              <p className="max-w-xs text-sm leading-relaxed text-[#231815]/75">
                Ceremony dates and venue details are being finalised. Please check back shortly for
                your personalised schedule.
              </p>
            </JharokhaFrame>
          )}
        </section>

        {/* Layer 2 VIP Guest Documents */}
        <section
          aria-labelledby="documents-heading"
          className="mx-auto mb-10 max-w-xl rounded-2xl border border-[#C89B3C]/45 bg-[#FAF6EE]/90 px-6 py-7 text-center shadow-[0_8px_24px_rgba(88,17,26,0.05)]"
        >
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C89B3C]/50 bg-[#F3C65F]/20 text-[#58111A]">
            <FileText className="h-4.5 w-4.5" />
          </div>
          <h2
            id="documents-heading"
            className="font-serif-royal mt-3 text-xl font-semibold text-[#58111A]"
          >
            Guest Documents &amp; VIP Guides
          </h2>

          {files.length === 0 ? (
            <p className="mt-1.5 text-xs leading-relaxed text-[#231815]/70 sm:text-sm">
              No travel guides or protected PDFs have been shared yet. They will appear here once
              ready.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5 text-left">
              {files.map((file) => (
                <li key={file.id}>
                  <button
                    type="button"
                    onClick={() => setActiveFile(file)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#C89B3C]/45 bg-[#FAF6EE] px-4 py-3 text-left transition hover:border-[#58111A] hover:bg-[#F3C65F]/15"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#58111A]">{file.title}</p>
                      {file.description && (
                        <p className="mt-0.5 text-xs text-[#231815]/70">{file.description}</p>
                      )}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C89B3C]/60 bg-[#58111A]/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#58111A]">
                      {file.isUnlocked ? (
                        <>
                          <FileText className="h-3 w-3" />
                          View
                        </>
                      ) : (
                        <>
                          <Lock className="h-3 w-3" />
                          VIP
                        </>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Share Invite Nearby / WhatsApp */}
        <section className="mx-auto max-w-xl text-center">
          <ShareInviteButton couple={couple} />
        </section>
      </main>

      {/* Layer 2 VIP PDF Modal */}
      <VipPdfModal
        file={activeFile}
        monogram={couple.monogram}
        onClose={() => setActiveFile(null)}
      />
    </div>
  );
}
