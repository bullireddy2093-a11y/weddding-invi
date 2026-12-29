"use client";

import confetti from "canvas-confetti";
import { AlertCircle, Eye, EyeOff, KeyRound, Lock, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { unlockWithPasscode, type UnlockActionState } from "@/app/actions";
import {
  CornerFiligree,
  JharokhaFrame,
  LotusDivider,
  ToranGarland,
} from "@/components/ornaments";
import type { Couple } from "@/lib/mock-data";

interface PasscodeGateProps {
  couple: Couple;
  initialError?: string;
}

const INITIAL_STATE: UnlockActionState = {
  status: "idle",
  message: "",
};

/**
 * Embossed 3D metallic gold wax seal displaying the couple's monogram.
 */
function GoldWaxSeal({ monogram, breaking }: { monogram: string; breaking: boolean }) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={
        breaking
          ? { scale: [1, 1.12, 0.72], rotate: [0, -6, 12], opacity: [1, 1, 0] }
          : { scale: 1, opacity: 1 }
      }
      transition={{ duration: breaking ? 0.55 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={breaking ? undefined : { scale: 1.05 }}
      className="relative flex h-[92px] w-[92px] items-center justify-center select-none sm:h-[104px] sm:w-[104px]"
    >
      {/* Outer scalloped wax edge SVG */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full drop-shadow-[0_10px_18px_rgba(35,24,21,0.48)]"
      >
        <defs>
          <radialGradient id="wax-gold-body" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="28%" stopColor="#F3C65F" />
            <stop offset="68%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#7A5513" />
          </radialGradient>
          <radialGradient id="wax-gold-recess" cx="65%" cy="72%" r="70%">
            <stop offset="0%" stopColor="#F3C65F" />
            <stop offset="55%" stopColor="#B8872B" />
            <stop offset="100%" stopColor="#6E4B10" />
          </radialGradient>
        </defs>

        {/* Organic melted wax silhouette */}
        <path
          d="M60 4C69 4 74 9 82 10C90 11 98 14 103 22C108 30 109 38 113 46C117 54 117 65 113 74C109 82 108 90 102 97C96 105 89 109 80 111C72 113 67 117 59 116C51 115 44 112 36 109C28 106 20 102 15 94C10 86 9 78 6 70C3 61 4 51 8 43C12 35 12 26 19 19C26 12 35 10 43 8C51 6 53 4 60 4Z"
          fill="url(#wax-gold-body)"
          stroke="#7A5513"
          strokeWidth="1.4"
        />

        {/* Raised outer bevel ring */}
        <circle cx="60" cy="60" r="44" stroke="#FFF2C2" strokeWidth="1.4" opacity="0.65" />

        {/* Recessed stamped inner disc */}
        <circle
          cx="60"
          cy="60"
          r="39"
          fill="url(#wax-gold-recess)"
          stroke="#6E4B10"
          strokeWidth="1.6"
        />

        {/* Fine dotted inner filigree ring */}
        <circle
          cx="60"
          cy="60"
          r="33.5"
          stroke="#FFF0B8"
          strokeWidth="1"
          strokeDasharray="2 3.5"
          opacity="0.8"
        />
      </svg>

      {/* Embossed couple monogram */}
      <span
        className="font-script-royal relative z-10 pt-1 text-[1.75rem] leading-none text-[#3D2505] sm:text-[2rem]"
        style={{
          textShadow:
            "0 1px 1px rgba(255, 244, 198, 0.78), 0 -1px 1px rgba(72, 46, 8, 0.45)",
        }}
      >
        {monogram}
      </span>
    </motion.div>
  );
}

/**
 * Layer 1 Passcode Gate: ornate royal envelope inside a Mughal/temple jharokha
 * palace arch, sealed with an embossed 3D gold wax seal.
 */
export function PasscodeGate({ couple, initialError }: PasscodeGateProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [showCode, setShowCode] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const [state, formAction, isPending] = useActionState(unlockWithPasscode, {
    ...INITIAL_STATE,
    ...(initialError ? { status: "error" as const, message: initialError } : {}),
  });

  useEffect(() => {
    if (state.status !== "success") return;

    setIsOpening(true);

    if (!shouldReduceMotion) {
      // Twin gold & maroon royal confetti bursts
      confetti({
        particleCount: 65,
        angle: 60,
        spread: 65,
        origin: { x: 0.18, y: 0.62 },
        colors: ["#58111A", "#C89B3C", "#F3C65F", "#FAF6EE"],
        scalar: 1.05,
      });
      confetti({
        particleCount: 65,
        angle: 120,
        spread: 65,
        origin: { x: 0.82, y: 0.62 },
        colors: ["#58111A", "#C89B3C", "#F3C65F", "#FAF6EE"],
        scalar: 1.05,
      });
    }

    const delayMs = shouldReduceMotion ? 180 : 1050;
    const timer = window.setTimeout(() => {
      router.refresh();
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [state.status, router, shouldReduceMotion]);

  const errorMessage = state.status === "error" ? state.message : "";

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Velvet palace curtains / arch doors parting smoothly on unlock */}
      <AnimatePresence>
        {isOpening && !shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 flex overflow-hidden"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: ["-100%", "0%", "-100%"] }}
              transition={{ duration: 1.1, times: [0, 0.35, 1], ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-1/2 border-r-2 border-[#C89B3C] bg-[#58111A] shadow-[12px_0_40px_rgba(35,24,21,0.55)]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(61,10,17,0.45) 0px, rgba(107,22,33,0.18) 28px, rgba(61,10,17,0.45) 56px)",
              }}
            >
              <div className="absolute inset-y-0 right-3 w-px bg-[#F3C65F]/55" />
            </motion.div>

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: ["100%", "0%", "100%"] }}
              transition={{ duration: 1.1, times: [0, 0.35, 1], ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-1/2 border-l-2 border-[#C89B3C] bg-[#58111A] shadow-[-12px_0_40px_rgba(35,24,21,0.55)]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(61,10,17,0.45) 0px, rgba(107,22,33,0.18) 28px, rgba(61,10,17,0.45) 56px)",
              }}
            >
              <div className="absolute inset-y-0 left-3 w-px bg-[#F3C65F]/55" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Top hanging marigold & jasmine toran garland */}
      <div className="sticky top-0 z-30 w-full">
        <ToranGarland />
      </div>

      {/* Subtle corner filigree mandala borders on desktop */}
      <div className="pointer-events-none fixed inset-0 z-10 hidden lg:block">
        <CornerFiligree
          position="top-left"
          size={134}
          className="absolute left-3 top-[92px] opacity-70"
        />
        <CornerFiligree
          position="top-right"
          size={134}
          className="absolute right-3 top-[92px] opacity-70"
        />
        <CornerFiligree
          position="bottom-left"
          size={134}
          className="absolute bottom-3 left-3 opacity-70"
        />
        <CornerFiligree
          position="bottom-right"
          size={134}
          className="absolute bottom-3 right-3 opacity-70"
        />
      </div>

      <main className="relative z-20 mx-auto flex min-h-[calc(100vh-110px)] max-w-4xl flex-col items-center justify-center px-4 pb-16 pt-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <JharokhaFrame
            variant="ivory"
            className="max-w-[560px]"
            contentClassName="px-7 pb-12 pt-24 sm:px-12 sm:pt-28"
          >
            {/* Header greeting */}
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C89B3C]">
              <Lock className="h-3.5 w-3.5 text-[#58111A]" />
              Private Royal Invitation
            </p>

            <h1 className="font-serif-royal mt-3 text-3xl font-semibold tracking-tight text-[#58111A] sm:text-4xl">
              {couple.bride}
              <span className="font-script-royal mx-2.5 text-3xl font-normal text-[#C89B3C] sm:text-4xl">
                &amp;
              </span>
              {couple.groom}
            </h1>

            <LotusDivider className="my-4 max-w-[260px]" />

            {/* Ornate Royal Envelope with 3D Embossed Gold Wax Seal */}
            <div className="relative mx-auto mt-1 mb-6 w-full max-w-[336px]">
              <div
                className="relative h-[196px] w-full overflow-hidden rounded-xl border border-[#C89B3C]/80 bg-[#58111A] shadow-[0_20px_42px_rgba(88,17,26,0.34)]"
                style={{ perspective: "900px" }}
              >
                {/* Inner ivory silk card peeking up when unsealed */}
                <motion.div
                  initial={{ y: 26, opacity: 0.85 }}
                  animate={isOpening ? { y: -18, opacity: 1 } : { y: 26, opacity: 0.85 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-4 bottom-3 top-6 rounded-lg border border-[#C89B3C]/60 bg-[#FAF6EE] p-3 text-center shadow-inner"
                >
                  <p className="font-serif-royal text-sm font-semibold tracking-wide text-[#58111A]">
                    Subh Vivah
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#C89B3C]">
                    You Are Cordially Invited
                  </p>
                </motion.div>

                {/* Envelope side & bottom folds */}
                <svg
                  viewBox="0 0 340 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {/* Left fold */}
                  <path d="M0 0L170 112L0 200V0Z" fill="#4A0D15" />
                  {/* Right fold */}
                  <path d="M340 0L170 112L340 200V0Z" fill="#4E0E16" />
                  {/* Bottom fold */}
                  <path d="M0 200L170 96L340 200H0Z" fill="#58111A" />
                  {/* Fine temple gold inner seam lines */}
                  <path d="M0 200L170 96L340 200" stroke="#C89B3C" strokeWidth="1.4" opacity="0.7" />
                  <path d="M8 196L170 104L332 196" stroke="#F3C65F" strokeWidth="0.6" opacity="0.45" />
                </svg>

                {/* Animated top flap */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={isOpening ? { rotateX: -165 } : { rotateX: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "50% 0%", transformStyle: "preserve-3d" }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[126px]"
                >
                  <svg
                    viewBox="0 0 340 126"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="h-full w-full drop-shadow-[0_6px_12px_rgba(35,24,21,0.35)]"
                  >
                    <defs>
                      <linearGradient id="royal-flap" x1="0" y1="0" x2="340" y2="126">
                        <stop offset="0%" stopColor="#6B1621" />
                        <stop offset="50%" stopColor="#58111A" />
                        <stop offset="100%" stopColor="#3D0A11" />
                      </linearGradient>
                    </defs>
                    <path d="M0 0H340L170 122L0 0Z" fill="url(#royal-flap)" />
                    <path d="M2 1L170 120L338 1" stroke="#C89B3C" strokeWidth="2.2" />
                    <path d="M18 6L170 109L322 6" stroke="#F3C65F" strokeWidth="0.8" opacity="0.65" />
                  </svg>
                </motion.div>

                {/* Centered 3D Gold Wax Seal */}
                <button
                  type="button"
                  aria-label="Focus invitation passcode input"
                  onClick={() => inputRef.current?.focus()}
                  className="absolute left-1/2 top-[112px] z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C65F]"
                >
                  <GoldWaxSeal monogram={couple.monogram} breaking={isOpening} />
                </button>
              </div>
            </div>

            {/* Passcode Form */}
            <form action={formAction} className="w-full max-w-sm space-y-4">
              <div className="text-left">
                <label
                  htmlFor="passcode"
                  className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#58111A]"
                >
                  <KeyRound className="h-3.5 w-3.5 text-[#C89B3C]" />
                  Enter Invitation Passcode
                </label>

                <div className="relative">
                  <input
                    ref={inputRef}
                    id="passcode"
                    name="passcode"
                    type={showCode ? "text" : "password"}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    required
                    disabled={isPending || isOpening}
                    placeholder="Enter your code"
                    className="w-full rounded-xl border border-[#C89B3C]/70 bg-[#FAF6EE] px-4 py-3 pr-11 text-center text-sm font-semibold uppercase tracking-[0.22em] text-[#231815] shadow-inner transition placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#231815]/40 focus:border-[#58111A] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/35 disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCode((prev) => !prev)}
                    aria-label={showCode ? "Hide passcode" : "Show passcode"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#58111A]/65 transition hover:text-[#58111A]"
                  >
                    {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#58111A]/25 bg-[#58111A]/8 px-3.5 py-2.5 text-left text-xs leading-relaxed text-[#58111A]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#58111A]" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={isPending || isOpening}
                whileHover={isPending || isOpening ? undefined : { scale: 1.02 }}
                whileTap={isPending || isOpening ? undefined : { scale: 0.98 }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C89B3C] bg-[#58111A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#FAF6EE] shadow-[0_10px_24px_rgba(88,17,26,0.28)] transition hover:bg-[#3D0A11] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Sparkles className="h-4 w-4 text-[#F3C65F]" />
                {isOpening
                  ? "Unsealing Invitation..."
                  : isPending
                    ? "Verifying..."
                    : "Unseal Invitation"}
              </motion.button>
            </form>

            <p className="mt-5 text-[11px] leading-relaxed text-[#231815]/60">
              Have a personal invitation link? Opening it unlocks your card automatically.
            </p>
          </JharokhaFrame>
        </motion.div>
      </main>
    </div>
  );
}
