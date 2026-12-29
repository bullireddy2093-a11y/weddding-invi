import type { ReactNode } from "react";

interface JharokhaFrameProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  variant?: "ivory" | "maroon";
}

/**
 * Arched Mughal / temple jharokha card frame that cradles invitation content
 * with a cusped ogee crown, gold pillars, and lotus finial.
 */
export function JharokhaFrame({
  children,
  className = "",
  contentClassName = "",
  variant = "ivory",
}: JharokhaFrameProps) {
  const isMaroon = variant === "maroon";
  const textTone = isMaroon ? "text-[#FAF6EE]" : "text-[#231815]";
  const innerStroke = isMaroon ? "#F3C65F" : "#C89B3C";
  const outerStroke = isMaroon ? "#C89B3C" : "#58111A";

  return (
    <div className={`relative mx-auto w-full max-w-xl ${className}`}>
      {/* SVG Arched Frame Shell */}
      <svg
        viewBox="0 0 420 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_22px_48px_rgba(88,17,26,0.18)]"
      >
        <defs>
          <linearGradient id={`jharokha-gold-${variant}`} x1="0" y1="0" x2="420" y2="560">
            <stop offset="0%" stopColor="#F3C65F" />
            <stop offset="45%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#9A7222" />
          </linearGradient>
        </defs>

        {/* Solid card silhouette with Mughal cusped ogee arch */}
        <path
          d="M28 548H392C402 548 408 542 408 532V194C408 164 388 148 362 142C352 114 334 94 308 88C288 60 258 46 228 42C220 30 214 20 210 10C206 20 200 30 192 42C162 46 132 60 112 88C86 94 68 114 58 142C32 148 12 164 12 194V532C12 542 18 548 28 548Z"
          fill={isMaroon ? "#58111A" : "#FAF6EE"}
          stroke={`url(#jharokha-gold-${variant})`}
          strokeWidth="5"
        />

        {/* Secondary outer hairline accent */}
        <path
          d="M36 538H384C392 538 398 532 398 524V196C398 172 380 158 356 152C346 124 328 106 304 100C284 74 256 60 226 56C218 46 214 38 210 30C206 38 202 46 194 56C164 60 136 74 116 100C92 106 74 124 64 152C40 158 22 172 22 196V524C22 532 28 538 36 538Z"
          stroke={outerStroke}
          strokeWidth="1.2"
          opacity={isMaroon ? 0.55 : 0.4}
        />

        {/* Inner gold filigree arch */}
        <path
          d="M44 528H376C382 528 386 524 386 518V200C386 180 370 168 348 162C338 136 322 118 298 112C278 88 252 74 224 70C216 62 213 56 210 50C207 56 204 62 196 70C168 74 142 88 122 112C98 118 82 136 72 162C50 168 34 180 34 200V518C34 524 38 528 44 528Z"
          stroke={innerStroke}
          strokeWidth="1.5"
          strokeDasharray="3 3"
          opacity="0.85"
        />

        {/* Top lotus kalash finial */}
        <circle cx="210" cy="14" r="4.5" fill="#F3C65F" stroke="#58111A" strokeWidth="1" />
        <path d="M210 2L214 10H206L210 2Z" fill="#C89B3C" />
        <circle cx="210" cy="40" r="3" fill={outerStroke} />

        {/* Subtle pillar bases */}
        <rect x="20" y="516" width="14" height="16" rx="2" fill={innerStroke} opacity="0.35" />
        <rect x="386" y="516" width="14" height="16" rx="2" fill={innerStroke} opacity="0.35" />

        {/* Base scallop accents */}
        <circle cx="210" cy="538" r="3" fill={innerStroke} />
        <circle cx="196" cy="538" r="1.8" fill={outerStroke} opacity="0.7" />
        <circle cx="224" cy="538" r="1.8" fill={outerStroke} opacity="0.7" />
      </svg>

      {/* Safe content slot inside the jharokha arch */}
      <div
        className={`relative z-10 flex min-h-[520px] flex-col items-center justify-center px-10 pb-14 pt-28 text-center sm:px-14 sm:pt-32 ${textTone} ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
