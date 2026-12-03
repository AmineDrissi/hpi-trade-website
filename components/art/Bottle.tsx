import type { SVGProps } from "react";

/**
 * Apothecary fragrance bottle form.
 */
export function Bottle({ id = "bottle-a", ...props }: SVGProps<SVGSVGElement> & { id?: string }) {
  const gradGlass = `${id}-glass`;
  const gradLiquid = `${id}-liquid`;
  const gradCap = `${id}-cap`;
  const shadow = `${id}-shadow`;

  return (
    <svg viewBox="0 0 240 320" fill="none" aria-hidden {...props}>
      <defs>
        <linearGradient id={gradGlass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c7e58" stopOpacity="0.15" />
          <stop offset="1" stopColor="#2c3a26" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={gradLiquid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d4a574" />
          <stop offset="1" stopColor="#8B6F47" />
        </linearGradient>
        <linearGradient id={gradCap} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d4a574" />
          <stop offset="1" stopColor="#8B6F47" />
        </linearGradient>
        <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2c3a26" stopOpacity="0.3" />
          <stop offset="1" stopColor="#2c3a26" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="120" cy="304" rx="56" ry="6" fill={`url(#${shadow})`} />

      {/* Cap */}
      <rect x="100" y="32" width="40" height="40" rx="2" fill={`url(#${gradCap})`} />
      {/* Neck */}
      <rect x="108" y="72" width="24" height="24" fill="#bfc9ab" opacity="0.4" />

      {/* Bottle body */}
      <path
        d="M76 96 Q 76 88, 84 88 H 156 Q 164 88, 164 96 V 280 Q 164 290, 154 290 H 86 Q 76 290, 76 280 Z"
        fill={`url(#${gradGlass})`}
        stroke="#4A5C3A"
        strokeOpacity="0.5"
        strokeWidth="0.6"
      />

      {/* Liquid level */}
      <path
        d="M80 138 Q 80 132, 86 132 H 154 Q 160 132, 160 138 V 280 Q 160 286, 154 286 H 86 Q 80 286, 80 280 Z"
        fill={`url(#${gradLiquid})`}
        opacity="0.85"
      />

      {/* Highlight */}
      <rect x="84" y="106" width="4" height="170" rx="2" fill="#ffffff" opacity="0.45" />

      {/* Label */}
      <rect x="86" y="180" width="68" height="74" fill="#fbf8f1" opacity="0.93" />
      <text
        x="120"
        y="204"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="11"
        letterSpacing="2"
        fill="#2c3a26"
      >
        EAU
      </text>
      <text
        x="120"
        y="222"
        textAnchor="middle"
        fontFamily="serif"
        fontStyle="italic"
        fontSize="14"
        fill="#8B6F47"
      >
        no. III
      </text>
      <line x1="100" y1="232" x2="140" y2="232" stroke="#8B6F47" strokeWidth="0.5" />
      <text
        x="120"
        y="246"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="6"
        letterSpacing="2"
        fill="#4A5C3A"
      >
        AMBER · WOODS
      </text>
    </svg>
  );
}
