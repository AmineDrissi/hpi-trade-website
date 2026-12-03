import type { SVGProps } from "react";

/**
 * Editorial jar silhouette for product mockups.
 * Built from gradient fills only (no bitmap dependency).
 */
export function Jar({ id = "jar-a", ...props }: SVGProps<SVGSVGElement> & { id?: string }) {
  const gradGlass = `${id}-glass`;
  const gradLid = `${id}-lid`;
  const gradContent = `${id}-content`;
  const shadow = `${id}-shadow`;

  return (
    <svg viewBox="0 0 240 320" fill="none" aria-hidden {...props}>
      <defs>
        <linearGradient id={gradLid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a4a30" />
          <stop offset="0.4" stopColor="#5a6e48" />
          <stop offset="1" stopColor="#2c3a26" />
        </linearGradient>
        <linearGradient id={gradGlass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbf8f1" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#f5f1e8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#e8ddc9" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={gradContent} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9efd9" />
          <stop offset="1" stopColor="#e8ddc9" />
        </linearGradient>
        <radialGradient id={shadow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2c3a26" stopOpacity="0.35" />
          <stop offset="1" stopColor="#2c3a26" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Drop shadow */}
      <ellipse cx="120" cy="304" rx="78" ry="8" fill={`url(#${shadow})`} />

      {/* Lid */}
      <rect x="56" y="38" width="128" height="28" rx="4" fill={`url(#${gradLid})`} />
      <rect x="56" y="62" width="128" height="6" fill="#1b1f18" opacity="0.35" />

      {/* Glass body */}
      <rect x="44" y="68" width="152" height="220" rx="10" fill={`url(#${gradGlass})`} stroke="#c7c0a8" strokeWidth="0.5" />

      {/* Content (cream) */}
      <path
        d="M48 108 Q 80 96, 120 102 T 192 108 V 282 Q 120 290, 48 282 Z"
        fill={`url(#${gradContent})`}
        opacity="0.95"
      />

      {/* Highlights on the glass */}
      <rect x="56" y="84" width="6" height="170" rx="3" fill="#ffffff" opacity="0.45" />
      <rect x="178" y="120" width="3" height="110" rx="1.5" fill="#ffffff" opacity="0.3" />

      {/* Label */}
      <rect x="68" y="170" width="104" height="58" fill="#fbf8f1" opacity="0.85" />
      <text
        x="120"
        y="194"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="11"
        letterSpacing="3"
        fill="#2c3a26"
      >
        HPI · TRADE
      </text>
      <line x1="92" y1="202" x2="148" y2="202" stroke="#8B6F47" strokeWidth="0.6" />
      <text
        x="120"
        y="217"
        textAnchor="middle"
        fontFamily="serif"
        fontSize="8"
        letterSpacing="2"
        fill="#4A5C3A"
      >
        RAW SHEA · 200g
      </text>
    </svg>
  );
}
