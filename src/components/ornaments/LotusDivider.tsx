interface LotusDividerProps {
  className?: string;
  variant?: "default" | "maroon" | "gold";
}

const VARIANT_PALETTES = {
  default: {
    line: "#C89B3C",
    petalFill: "#FAF6EE",
    accentFill: "#58111A",
    highlight: "#F3C65F",
  },
  maroon: {
    line: "#C89B3C",
    petalFill: "#58111A",
    accentFill: "#F3C65F",
    highlight: "#FAF6EE",
  },
  gold: {
    line: "#58111A",
    petalFill: "#F3C65F",
    accentFill: "#58111A",
    highlight: "#FAF6EE",
  },
} as const;

/**
 * Symmetric temple-gold lotus divider used between royal invitation sections.
 */
export function LotusDivider({ className = "", variant = "default" }: LotusDividerProps) {
  const palette = VARIANT_PALETTES[variant];

  return (
    <div className={`flex w-full items-center justify-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 460 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full max-w-[460px]"
      >
        {/* Left tapering double line */}
        <line x1="12" y1="32" x2="174" y2="32" stroke={palette.line} strokeWidth="1.2" opacity="0.9" />
        <line x1="48" y1="36" x2="162" y2="36" stroke={palette.line} strokeWidth="0.65" opacity="0.55" />
        <line x1="48" y1="28" x2="162" y2="28" stroke={palette.line} strokeWidth="0.65" opacity="0.55" />

        {/* Right tapering double line */}
        <line x1="286" y1="32" x2="448" y2="32" stroke={palette.line} strokeWidth="1.2" opacity="0.9" />
        <line x1="298" y1="36" x2="412" y2="36" stroke={palette.line} strokeWidth="0.65" opacity="0.55" />
        <line x1="298" y1="28" x2="412" y2="28" stroke={palette.line} strokeWidth="0.65" opacity="0.55" />

        {/* End diamond stops */}
        <path d="M12 32L18 28L24 32L18 36Z" fill={palette.line} />
        <path d="M436 32L442 28L448 32L442 36Z" fill={palette.line} />
        <circle cx="34" cy="32" r="2" fill={palette.accentFill} />
        <circle cx="426" cy="32" r="2" fill={palette.accentFill} />

        {/* Sweeping filigree curls flanking the lotus */}
        <path
          d="M174 32C164 16 146 18 148 28C150 35 159 35 160 28"
          stroke={palette.line}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M174 32C164 48 146 46 148 36C150 29 159 29 160 36"
          stroke={palette.line}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M286 32C296 16 314 18 312 28C310 35 301 35 300 28"
          stroke={palette.line}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M286 32C296 48 314 46 312 36C310 29 301 29 300 36"
          stroke={palette.line}
          strokeWidth="1.15"
          strokeLinecap="round"
        />

        {/* Lotus base calyx */}
        <path
          d="M204 42C218 50 242 50 256 42C246 42 238 40 230 43C222 40 214 42 204 42Z"
          fill={palette.accentFill}
          stroke={palette.line}
          strokeWidth="1.1"
        />

        {/* Outer reclining petals */}
        <path
          d="M230 40C214 44 192 40 184 26C198 22 214 28 230 40Z"
          fill={palette.petalFill}
          stroke={palette.line}
          strokeWidth="1.2"
        />
        <path
          d="M230 40C246 44 268 40 276 26C262 22 246 28 230 40Z"
          fill={palette.petalFill}
          stroke={palette.line}
          strokeWidth="1.2"
        />

        {/* Mid petals */}
        <path
          d="M230 40C212 34 198 22 204 10C216 14 226 24 230 40Z"
          fill={palette.highlight}
          fillOpacity="0.45"
          stroke={palette.line}
          strokeWidth="1.2"
        />
        <path
          d="M230 40C248 34 262 22 256 10C244 14 234 24 230 40Z"
          fill={palette.highlight}
          fillOpacity="0.45"
          stroke={palette.line}
          strokeWidth="1.2"
        />

        {/* Center upright lotus crown petal */}
        <path
          d="M230 42C218 30 218 14 230 4C242 14 242 30 230 42Z"
          fill={palette.accentFill}
          stroke={palette.line}
          strokeWidth="1.35"
        />
        <path
          d="M230 34C224 26 224 17 230 10C236 17 236 26 230 34Z"
          fill={palette.highlight}
          fillOpacity="0.9"
        />

        {/* Flanking accent pearls */}
        <circle cx="179" cy="32" r="2.6" fill={palette.highlight} stroke={palette.line} strokeWidth="0.9" />
        <circle cx="281" cy="32" r="2.6" fill={palette.highlight} stroke={palette.line} strokeWidth="0.9" />
        <circle cx="230" cy="54" r="2.2" fill={palette.line} />
      </svg>
    </div>
  );
}
