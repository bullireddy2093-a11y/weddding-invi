"use client";

import { Check, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";
import type { Couple } from "@/lib/mock-data";

interface ShareInviteButtonProps {
  couple: Couple;
}

/**
 * Mobile-first share control using navigator.share() for Nearby Share / AirDrop
 * / WhatsApp, with clipboard copy and direct WhatsApp fallback.
 */
export function ShareInviteButton({ couple }: ShareInviteButtonProps) {
  const [feedback, setFeedback] = useState<string | null>(null);

  const getShareDetails = () => {
    const url = typeof window !== "undefined" ? window.location.origin : "";
    const title = `${couple.bride} & ${couple.groom} — Wedding Invitation`;
    const text = `You're invited to celebrate the wedding of ${couple.bride} & ${couple.groom}.`;
    return { title, text, url };
  };

  const showTempFeedback = (message: string) => {
    setFeedback(message);
    window.setTimeout(() => setFeedback(null), 2600);
  };

  const copyFallback = async (url: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement("textarea");
        temp.value = url;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showTempFeedback("Invitation link copied!");
    } catch {
      showTempFeedback("Please copy the link from your address bar.");
    }
  };

  const handleShare = async () => {
    const { title, text, url } = getShareDetails();

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }

    await copyFallback(url);
  };

  const handleWhatsApp = () => {
    const { text, url } = getShareDetails();
    const waUrl = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`.trim())}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C89B3C] bg-[#58111A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6EE] shadow-sm transition hover:bg-[#3D0A11]"
        >
          {feedback ? (
            <Check className="h-3.5 w-3.5 text-[#F3C65F]" />
          ) : (
            <Share2 className="h-3.5 w-3.5 text-[#F3C65F]" />
          )}
          Share Invite Nearby / WhatsApp
        </button>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C89B3C]/70 bg-[#FAF6EE] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#58111A] transition hover:border-[#58111A] hover:bg-[#F3C65F]/20"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#58111A]" />
          WhatsApp
        </button>
      </div>

      {feedback && (
        <p role="status" className="text-xs font-medium text-[#58111A]">
          {feedback}
        </p>
      )}
    </div>
  );
}
