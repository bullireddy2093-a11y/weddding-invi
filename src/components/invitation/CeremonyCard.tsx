"use client";

import {
  Calendar,
  CalendarPlus,
  Clock,
  Crown,
  ExternalLink,
  MapPin,
  Music,
  Navigation,
  Shirt,
  Sparkles,
  Sun,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState, type MouseEvent, type TouchEvent } from "react";
import { JharokhaFrame, LotusDivider } from "@/components/ornaments";
import { buildCeremonyIcs, getGoogleMapsUrl } from "@/lib/event-utils";
import type { Ceremony, CeremonyType, Couple } from "@/lib/mock-data";

interface CeremonyCardProps {
  ceremony: Ceremony;
  couple: Couple;
  index: number;
}

interface CeremonyTheme {
  label: string;
  variant: "ivory" | "maroon";
  Icon: typeof Sparkles;
  accentBadge: string;
}

const CEREMONY_THEMES: Record<CeremonyType, CeremonyTheme> = {
  haldi: {
    label: "Haldi Ceremony",
    variant: "ivory",
    Icon: Sun,
    accentBadge: "border-[#C89B3C]/65 bg-[#F3C65F]/25 text-[#58111A]",
  },
  sangeet: {
    label: "Sangeet Evening",
    variant: "maroon",
    Icon: Music,
    accentBadge: "border-[#F3C65F]/65 bg-[#F3C65F]/15 text-[#F3C65F]",
  },
  muhurtham: {
    label: "Sacred Muhurtham",
    variant: "ivory",
    Icon: Sparkles,
    accentBadge: "border-[#C89B3C]/70 bg-[#58111A]/8 text-[#58111A]",
  },
  reception: {
    label: "Grand Reception",
    variant: "maroon",
    Icon: Crown,
    accentBadge: "border-[#F3C65F]/65 bg-[#F3C65F]/15 text-[#F3C65F]",
  },
};

function resolveCeremonyType(ceremony: Ceremony): CeremonyType | null {
  if (ceremony.type) return ceremony.type;
  const key = `${ceremony.id} ${ceremony.title}`.toLowerCase();
  if (key.includes("haldi")) return "haldi";
  if (key.includes("sangeet")) return "sangeet";
  if (key.includes("muhurtham")) return "muhurtham";
  if (key.includes("reception")) return "reception";
  return null;
}

function cleanField(value?: string): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Mobile-first royal jharokha ceremony card supporting Haldi, Sangeet,
 * Muhurtham, and Reception. Glides up on scroll, with subtle 3D tilt and
 * golden silk shimmer on hover or tap (honoring prefers-reduced-motion).
 */
export function CeremonyCard({ ceremony, couple, index }: CeremonyCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const ceremonyType = resolveCeremonyType(ceremony);
  const theme: CeremonyTheme = ceremonyType
    ? CEREMONY_THEMES[ceremonyType]
    : {
        label: "Wedding Ceremony",
        variant: "ivory",
        Icon: Sparkles,
        accentBadge: "border-[#C89B3C]/65 bg-[#58111A]/8 text-[#58111A]",
      };

  const isMaroon = theme.variant === "maroon";
  const Icon = theme.Icon;

  const date = cleanField(ceremony.date);
  const time = cleanField(ceremony.time);
  const venue = cleanField(ceremony.venue);
  const address = cleanField(ceremony.address);
  const dressCode = cleanField(ceremony.dressCode);

  const mapsUrl = getGoogleMapsUrl(ceremony);
  const icsContent = buildCeremonyIcs(ceremony, couple);

  const handleSaveCalendar = () => {
    if (!icsContent) return;
    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${ceremony.id}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const detailRows = [
    date ? { key: "date", label: "Date", value: date, RowIcon: Calendar } : null,
    time ? { key: "time", label: "Time", value: time, RowIcon: Clock } : null,
    venue ? { key: "venue", label: "Venue", value: venue, RowIcon: MapPin } : null,
    address ? { key: "address", label: "Address", value: address, RowIcon: Navigation } : null,
    dressCode ? { key: "dressCode", label: "Dress Code", value: dressCode, RowIcon: Shirt } : null,
  ].filter((row): row is NonNullable<typeof row> => row !== null);

  const applyTilt = (clientX: number, clientY: number, rect: DOMRect) => {
    if (shouldReduceMotion) return;
    const xRatio = (clientX - rect.left) / rect.width;
    const yRatio = (clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - yRatio) * 8,
      rotateY: (xRatio - 0.5) * 9,
      glareX: xRatio * 100,
      glareY: yRatio * 100,
      active: true,
    });
  };

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    applyTilt(event.clientX, event.clientY, event.currentTarget.getBoundingClientRect());
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    applyTilt(touch.clientX, touch.clientY, event.currentTarget.getBoundingClientRect());
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 34 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, delay: Math.min(index * 0.12, 0.36), ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: "1100px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      onTouchStart={handleTouchStart}
      onTouchEnd={resetTilt}
      className="relative w-full"
    >
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
        }
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full"
      >
        <JharokhaFrame
          variant={theme.variant}
          className="max-w-[520px]"
          contentClassName="relative min-h-[420px] px-7 pb-12 pt-24 sm:px-12 sm:pt-28"
        >
          {/* Subtle golden silk shimmer overlay on hover/tap */}
          {!shouldReduceMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 inset-y-12 rounded-[40%] transition-opacity duration-300"
              style={{
                opacity: tilt.active ? 1 : 0,
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(243, 198, 95, ${
                  isMaroon ? "0.22" : "0.2"
                }), transparent 58%)`,
              }}
            />
          )}

          <span
            className={`relative z-10 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] ${theme.accentBadge}`}
          >
            <Icon className="h-3.5 w-3.5" />
            {theme.label}
          </span>

          <h3
            className={`font-serif-royal relative z-10 mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${
              isMaroon ? "text-[#FAF6EE]" : "text-[#58111A]"
            }`}
          >
            {ceremony.title}
          </h3>

          <LotusDivider
            variant={isMaroon ? "maroon" : "default"}
            className="relative z-10 my-5 max-w-[230px]"
          />

          {detailRows.length > 0 ? (
            <dl className="relative z-10 w-full max-w-xs space-y-3.5 text-center">
              {detailRows.map(({ key, label, value, RowIcon }) => (
                <div
                  key={key}
                  className={`flex flex-col items-center gap-1 border-b pb-3 last:border-b-0 last:pb-0 ${
                    isMaroon ? "border-[#F3C65F]/20" : "border-[#C89B3C]/28"
                  }`}
                >
                  <dt
                    className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] ${
                      isMaroon ? "text-[#F3C65F]" : "text-[#C89B3C]"
                    }`}
                  >
                    <RowIcon className="h-3.5 w-3.5" />
                    {label}
                  </dt>
                  <dd
                    className={`text-sm font-medium leading-relaxed ${
                      isMaroon ? "text-[#FAF6EE]/92" : "text-[#231815]"
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p
              className={`relative z-10 max-w-xs text-sm leading-relaxed ${
                isMaroon ? "text-[#FAF6EE]/75" : "text-[#231815]/70"
              }`}
            >
              Event details for this ceremony will be shared soon.
            </p>
          )}

          {/* Action buttons: hidden automatically while venue or date details are missing/TBA */}
          {(mapsUrl || icsContent) && (
            <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {mapsUrl && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                    isMaroon
                      ? "border-[#F3C65F]/75 bg-[#F3C65F] text-[#231815] hover:brightness-105"
                      : "border-[#58111A] bg-[#58111A] text-[#FAF6EE] hover:bg-[#3D0A11]"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Open in Google Maps
                  <ExternalLink className="h-3 w-3 opacity-80" />
                </a>
              )}

              {icsContent && (
                <button
                  type="button"
                  onClick={handleSaveCalendar}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                    isMaroon
                      ? "border-[#F3C65F]/70 bg-transparent text-[#FAF6EE] hover:bg-[#F3C65F]/15"
                      : "border-[#C89B3C] bg-[#FAF6EE] text-[#58111A] hover:border-[#58111A] hover:bg-[#F3C65F]/20"
                  }`}
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  Save to Calendar
                </button>
              )}
            </div>
          )}
        </JharokhaFrame>
      </motion.div>
    </motion.article>
  );
}
