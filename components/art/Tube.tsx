import type { SVGProps } from "react";

/**
 * Cosmetic tube silhouette for hand cream.
 */
export function Tube({ id = "tube-a", ...props }: SVGProps<SVGSVGElement> & { id?: string }) {
  const gradBody = `${id}-body`;
  const gradCap = `${id}-cap`;
  const shadow = `${id}-shadow`;

  return (
    <svg viewBox="0 0 240 320" fill="none" aria-hidden {...props}>
      <defs>
        <linearGradient id={gradBody} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f1ebde" />
          <stop offset="0.5" stopColor="#fbf8f1" />
          <stop offset="1" stopColor="#dfd5be" />
        </linearGradient>
        <linearGradient id={gradCap} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a6e48" />
          <stop offset="1" stopColor="#2c3a26" />
        </linearGradient>
        <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2c3a26" stopOpacity="0.3" />
          <stop offset="1" stopColor="#2c3a26" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="120" cy="304" rx="62" ry="6" fill={`url(#${shadow})`} />

      {/* Cap */}
      <rect x="78" y="244" width="84" height="48" rx="6" fill={`url(#${gradCap})`} />
      <rect x="78" y="290" width="84" height="6" fill="#1b1f18" opacity="0.4" />

      {/* Tube body */}
      <path
        d="M70 56 Q 70 48, 78 48 H 162 Q 170 48, 170 56 V 240 Q 170 248, 162 248 H 78 Q 70 248, 70 240 Z"
        fill={`url(#${gradBody})`}
        stroke="#cfc6ad"
        strokeWidth="0.5"
      />
      {/* Sealed top */}
      <path d="M70 56 Q 78 40, 90 56 Q 102 40, 114 56 Q 126 40, 138 56 Q 150 40, 162 56 Q 170 48, 170 56 H 70 Z" fill="#cfc6ad" />

      {/* Highlight */}
      <rect x="84" y="72" width="5" height="160" rx="2.5" fill="#ffffff" opacity="0.55" />

      {/* Label */}
      <text
        x="120"
        y="138"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="14"
        letterSpacing="3"
        fill="#2c3a26"
      >
        HAND
      </text>
      <text
        x="120"
        y="158"
        textAnchor="middle"
        fontFamily="serif"
        fontStyle="italic"
        fontSize="22"
        fill="#8B6F47"
      >
        crème
      </text>
      <line x1="92" y1="172" x2="148" y2="172" stroke="#8B6F47" strokeWidth="0.6" />
      <text
        x="120"
        y="188"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="7"
        letterSpacing="3"
        fill="#4A5C3A"
      >
        DAILY · 75ml
      </text>
      <text
        x="120"
        y="220"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="9"
        letterSpacing="3"
        fill="#4A5C3A"
      >
        N° 02
      </text>
    </svg>
  );
}
