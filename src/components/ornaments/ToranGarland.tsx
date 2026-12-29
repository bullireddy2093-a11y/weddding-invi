"use client";

import { motion } from "motion/react";

interface ToranGarlandProps {
  className?: string;
  animated?: boolean;
}

const SWAG_CENTERS = [120, 360, 600, 840, 1080, 1320];
const DROP_X_POSITIONS = [24, 240, 480, 720, 960, 1200, 1416];

function MarigoldBloom({ cx, cy, r = 10 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#D98A1B" stroke="#9A5B0E" strokeWidth="0.8" />
      <circle cx={cx} cy={cy} r={r * 0.78} fill="#F3C65F" />
      <circle cx={cx} cy={cy} r={r * 0.45} fill="#C89B3C" />
      <circle cx={cx} cy={cy} r={r * 0.22} fill="#FAF6EE" opacity="0.85" />
    </g>
  );
}

function JasmineBud({ cx, cy, r = 5.2 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#FAF6EE" stroke="#C89B3C" strokeWidth="0.7" />
      <circle cx={cx - r * 0.25} cy={cy - r * 0.25} r={r * 0.35} fill="#FFFFFF" opacity="0.9" />
    </g>
  );
}

/**
 * Full-width hanging marigold & jasmine toran garland designed for the top
 * edge of the wedding invitation viewport.
 */
export function ToranGarland({ className = "", animated = true }: ToranGarlandProps) {
  const garlandSvg = (
    <svg
      viewBox="0 0 1440 154"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      className="block h-auto w-full min-w-[720px] drop-shadow-[0_4px_10px_rgba(88,17,26,0.16)]"
    >
      {/* Top braided maroon & gold mounting cord */}
      <rect x="0" y="0" width="1440" height="9" fill="#58111A" />
      <line x1="0" y1="9" x2="1440" y2="9" stroke="#C89B3C" strokeWidth="2.5" />
      <line
        x1="0"
        y1="4.5"
        x2="1440"
        y2="4.5"
        stroke="#F3C65F"
        strokeWidth="1.2"
        strokeDasharray="10 8"
      />

      {/* Scalloped marigold & jasmine swags */}
      {SWAG_CENTERS.map((cx) => {
        const xStart = cx - 120;
        const xEnd = cx + 120;
        const swagPoints = [
          { t: 0.14, r: 9 },
          { t: 0.26, r: 5.5 },
          { t: 0.38, r: 10 },
          { t: 0.5, r: 11.5 },
          { t: 0.62, r: 10 },
          { t: 0.74, r: 5.5 },
          { t: 0.86, r: 9 },
        ];

        return (
          <g key={cx}>
            {/* Supporting gold cord */}
            <path
              d={`M${xStart} 12 Q${cx} 96 ${xEnd} 12`}
              stroke="#C89B3C"
              strokeWidth="2"
              fill="none"
            />
            {/* Inner mango-leaf band */}
            {[-72, -36, 0, 36, 72].map((offset) => (
              <path
                key={offset}
                d={`M${cx + offset} 10C${cx + offset - 8} 26 ${cx + offset - 6} 38 ${cx + offset} 46C${cx + offset + 6} 38 ${cx + offset + 8} 26 ${cx + offset} 10Z`}
                fill="#4D6639"
                fillOpacity="0.88"
                stroke="#C89B3C"
                strokeWidth="0.6"
              />
            ))}

            {/* Alternating marigold & jasmine blooms along the quadratic curve */}
            {swagPoints.map(({ t, r }, idx) => {
              const bx = (1 - t) * (1 - t) * xStart + 2 * (1 - t) * t * cx + t * t * xEnd;
              const by = (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * 96 + t * t * 12;
              return idx % 2 === 1 ? (
                <JasmineBud key={idx} cx={bx} cy={by} r={r} />
              ) : (
                <MarigoldBloom key={idx} cx={bx} cy={by} r={r} />
              );
            })}

            {/* Center mini brass bell tassel under each swag */}
            <line x1={cx} y1="64" x2={cx} y2="86" stroke="#C89B3C" strokeWidth="1.4" />
            <JasmineBud cx={cx} cy={72} r={4.5} />
            <path d={`M${cx - 6} 94L${cx + 6} 94L${cx + 3} 85L${cx - 3} 85Z`} fill="#C89B3C" />
            <circle cx={cx} cy="97" r="2.2" fill="#58111A" />
          </g>
        );
      })}

      {/* Vertical hanging latkan drops at swag junctions */}
      {DROP_X_POSITIONS.map((x, idx) => {
        const isTall = idx % 2 === 0;
        const bellY = isTall ? 128 : 108;

        return (
          <g key={x}>
            <line x1={x} y1="10" x2={x} y2={bellY} stroke="#C89B3C" strokeWidth="1.8" />
            <MarigoldBloom cx={x} cy={24} r={10} />
            <JasmineBud cx={x} cy={40} r={5.4} />
            <JasmineBud cx={x} cy={52} r={5.4} />
            <MarigoldBloom cx={x} cy={68} r={9.5} />
            <JasmineBud cx={x} cy={83} r={5.2} />
            {isTall && (
              <>
                <MarigoldBloom cx={x} cy={99} r={8.5} />
                <JasmineBud cx={x} cy={113} r={4.8} />
              </>
            )}
            {/* Gold temple bell finial */}
            <path
              d={`M${x - 8} ${bellY + 10}Q${x} ${bellY + 14} ${x + 8} ${bellY + 10}L${x + 4} ${bellY}L${x - 4} ${bellY}Z`}
              fill="#C89B3C"
              stroke="#58111A"
              strokeWidth="0.7"
            />
            <circle cx={x} cy={bellY + 14} r="2.8" fill="#58111A" />
            <circle cx={x} cy={bellY + 14} r="1.2" fill="#F3C65F" />
          </g>
        );
      })}
    </svg>
  );

  if (!animated) {
    return (
      <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`}>
        {garlandSvg}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full overflow-hidden pointer-events-none select-none ${className}`}
    >
      <motion.div
        animate={{ rotate: [0, 0.35, 0, -0.35, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "50% 0%" }}
      >
        {garlandSvg}
      </motion.div>
    </motion.div>
  );
}
