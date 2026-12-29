"use client";

import {
  AlertCircle,
  Download,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Lock,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { unlockVipFile, type VipUnlockActionState } from "@/app/actions";
import { LotusDivider } from "@/components/ornaments";
import type { PublicGuestFile } from "@/lib/mock-data";

interface VipPdfModalProps {
  file: PublicGuestFile | null;
  monogram: string;
  onClose: () => void;
}

const INITIAL_VIP_STATE: VipUnlockActionState = {
  status: "idle",
  message: "",
};

/**
 * Layer 2 VIP PDF modal featuring an animated embossed gold wax seal unlock
 * and protected inline PDF viewer served exclusively via /api/files/[fileId].
 */
export function VipPdfModal({ file, monogram, onClose }: VipPdfModalProps) {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [showCode, setShowCode] = useState(false);
  const [locallyUnlocked, setLocallyUnlocked] = useState(false);
  const [breakingSeal, setBreakingSeal] = useState(false);

  const [state, formAction, isPending] = useActionState(unlockVipFile, INITIAL_VIP_STATE);

  useEffect(() => {
    setLocallyUnlocked(false);
    setBreakingSeal(false);
    setShowCode(false);
  }, [file?.id]);

  useEffect(() => {
    if (!file || state.status !== "success" || state.fileId !== file.id) return;

    setBreakingSeal(true);
    const timer = window.setTimeout(() => {
      setLocallyUnlocked(true);
      setBreakingSeal(false);
      router.refresh();
    }, shouldReduceMotion ? 120 : 620);

    return () => window.clearTimeout(timer);
  }, [state.status, state.fileId, file, router, shouldReduceMotion]);

  useEffect(() => {
    if (!file) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [file, onClose]);

  const isUnlocked = Boolean(file && (file.isUnlocked || locallyUnlocked));

  return (
    <AnimatePresence>
      {file && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231815]/68 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vip-modal-title"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-[#C89B3C] bg-[#FAF6EE] shadow-[0_28px_64px_rgba(35,24,21,0.48)]"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-[#C89B3C]/40 bg-[#58111A] px-5 py-4 text-[#FAF6EE]">
              <div className="flex min-w-0 items-center gap-2.5">
                {isUnlocked ? (
                  <FileText className="h-4.5 w-4.5 shrink-0 text-[#F3C65F]" />
                ) : (
                  <Lock className="h-4.5 w-4.5 shrink-0 text-[#F3C65F]" />
                )}
                <h3
                  id="vip-modal-title"
                  className="font-serif-royal truncate text-xl font-semibold sm:text-2xl"
                >
                  {file.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close document modal"
                className="ml-3 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F3C65F]/45 text-[#FAF6EE] transition hover:bg-[#F3C65F]/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body: either Layer 2 wax-seal passcode gate or inline PDF viewer */}
            {isUnlocked ? (
              <div className="flex flex-1 flex-col overflow-hidden p-4 sm:p-5">
                <iframe
                  src={file.fileUrl}
                  title={file.title}
                  className="min-h-[380px] w-full flex-1 rounded-xl border border-[#C89B3C]/45 bg-white sm:min-h-[460px]"
                />
                <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                  <a
                    href={file.fileUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C] bg-[#58111A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6EE] transition hover:bg-[#3D0A11]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#F3C65F]" />
                    Download PDF
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center px-6 py-8 text-center sm:px-10 sm:py-10">
                {/* Animated embossed gold wax seal */}
                <motion.div
                  animate={
                    breakingSeal && !shouldReduceMotion
                      ? { scale: [1, 1.16, 0.65], rotate: [0, -8, 16], opacity: [1, 1, 0] }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#7A5513] shadow-[0_12px_24px_rgba(88,17,26,0.28)]"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #FFF0B8 0%, #F3C65F 32%, #C89B3C 72%, #7A5513 100%)",
                  }}
                >
                  <span
                    className="font-script-royal pt-1 text-3xl leading-none text-[#3D2505]"
                    style={{
                      textShadow:
                        "0 1px 1px rgba(255, 244, 198, 0.78), 0 -1px 1px rgba(72, 46, 8, 0.4)",
                    }}
                  >
                    {monogram}
                  </span>
                </motion.div>

                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C89B3C]">
                  Layer 2 • VIP Access
                </p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#231815]/78">
                  This protected document requires a VIP passcode to break the seal and view.
                </p>

                <LotusDivider className="my-5 max-w-[220px]" />

                <form action={formAction} className="w-full max-w-xs space-y-3.5">
                  <input type="hidden" name="fileId" value={file.id} />
                  <label
                    htmlFor="vipPasscode"
                    className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#58111A]"
                  >
                    <KeyRound className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Enter VIP Passcode
                  </label>

                  <div className="relative">
                    <input
                      id="vipPasscode"
                      name="vipPasscode"
                      type={showCode ? "text" : "password"}
                      autoComplete="off"
                      required
                      disabled={isPending || breakingSeal}
                      placeholder="Enter VIP code"
                      className="w-full rounded-xl border border-[#C89B3C]/70 bg-[#FAF6EE] px-4 py-3 pr-10 text-center text-sm font-semibold tracking-[0.18em] text-[#231815] focus:border-[#58111A] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/35"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCode((prev) => !prev)}
                      aria-label={showCode ? "Hide VIP passcode" : "Show VIP passcode"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#58111A]/65 hover:text-[#58111A]"
                    >
                      {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {state.status === "error" && state.fileId === file.id && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-[#58111A]/25 bg-[#58111A]/8 px-3 py-2 text-left text-xs text-[#58111A]"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{state.message}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isPending || breakingSeal}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C89B3C] bg-[#58111A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6EE] transition hover:bg-[#3D0A11] disabled:opacity-65"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#F3C65F]" />
                    {breakingSeal ? "Unsealing..." : isPending ? "Checking..." : "Unlock VIP PDF"}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
