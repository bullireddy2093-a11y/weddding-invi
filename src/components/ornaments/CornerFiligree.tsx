export type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

interface CornerFiligreeProps {
  position?: CornerPosition;
  className?: string;
  color?: string;
  accentColor?: string;
  size?: number;
}

const POSITION_TRANSFORMS: Record<CornerPosition, string> = {
  "top-left": "",
  "top-right": "scale(-1, 1)",
  "bottom-left": "scale(1, -1)",
  "bottom-right": "scale(-1, -1)",
};

/**
 * Crisp quadrant filigree mandala corner border inspired by South-Indian temple
 * carvings and Mughal manuscript illumination.
 */
export function CornerFiligree({
  position = "top-left",
  className = "",
  color = "#C89B3C",
  accentColor = "#58111A",
  size = 156,
}: CornerFiligreeProps) {
  const transform = POSITION_TRANSFORMS[position];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={transform ? { transform } : undefined}
    >
      {/* Outer double border framing lines */}
      <path d="M4 176V12C4 7.58 7.58 4 12 4H176" stroke={color} strokeWidth="2.2" />
      <path d="M12 164V18C12 14.69 14.69 12 18 12H164" stroke={color} strokeWidth="1" opacity="0.85" />

      {/* Corner square medallion */}
      <rect x="4" y="4" width="16" height="16" rx="2" fill={accentColor} stroke={color} strokeWidth="1.2" />
      <path d="M12 7L17 12L12 17L7 12Z" fill="#F3C65F" />

      {/* Radiating quarter-mandala concentric arcs */}
      <path d="M12 78A66 66 0 0 0 78 12" stroke={color} strokeWidth="1.1" opacity="0.7" />
      <path
        d="M12 96A84 84 0 0 0 96 12"
        stroke={color}
        strokeWidth="0.9"
        strokeDasharray="2.5 4.5"
        opacity="0.9"
      />
      <path d="M12 118A106 106 0 0 0 118 12" stroke={color} strokeWidth="0.85" opacity="0.45" />

      {/* Inner scalloped lotus quarter-petals */}
      <path
        d="M12 48C26 48 34 40 38 28C42 40 50 48 64 48"
        stroke={color}
        strokeWidth="1.25"
        fill="none"
        opacity="0.9"
      />
      <path
        d="M12 12C24 20 34 32 38 48C22 44 12 34 12 12Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.1"
      />
      <path
        d="M12 12C20 24 32 34 48 38C44 22 34 12 12 12Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.1"
      />
      <path
        d="M18 18C32 22 46 32 58 58C32 46 22 32 18 18Z"
        fill={accentColor}
        fillOpacity="0.12"
        stroke={color}
        strokeWidth="1.15"
      />

      {/* Five radiating mandala teardrop petals */}
      <g fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.1">
        <path d="M22 66C30 56 44 58 46 70C36 74 26 74 22 66Z" />
        <path d="M36 52C44 40 56 40 60 52C52 60 42 60 36 52Z" />
        <path d="M52 36C40 44 40 56 52 60C60 52 60 42 52 36Z" />
        <path d="M66 22C56 30 58 44 70 46C74 36 74 26 66 22Z" />
      </g>

      {/* Jewel dots along the quarter arc */}
      <circle cx="24" cy="94" r="2.2" fill={accentColor} stroke={color} strokeWidth="0.9" />
      <circle cx="44" cy="84" r="2.6" fill="#F3C65F" stroke={color} strokeWidth="0.8" />
      <circle cx="66" cy="66" r="3.4" fill={accentColor} stroke={color} strokeWidth="1.1" />
      <circle cx="84" cy="44" r="2.6" fill="#F3C65F" stroke={color} strokeWidth="0.8" />
      <circle cx="94" cy="24" r="2.2" fill={accentColor} stroke={color} strokeWidth="0.9" />

      {/* Outer tapering filigree curls along top and left edges */}
      <path
        d="M118 12C126 12 130 18 126 24C122 28 116 25 117 20"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M12 118C12 126 18 130 24 126C28 122 25 116 20 117"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M138 12L144 8L150 12L144 16Z" fill={color} />
      <path d="M12 138L8 144L12 150L16 144Z" fill={color} />
      <circle cx="164" cy="12" r="2" fill={accentColor} />
      <circle cx="12" cy="164" r="2" fill={accentColor} />

      {/* Corner diagonal finial */}
      <path d="M74 74L92 92" stroke={color} strokeWidth="1" strokeDasharray="2 3" opacity="0.7" />
      <path d="M90 90L98 93L95 100L88 97Z" fill={color} opacity="0.8" />
    </svg>
  );
}
