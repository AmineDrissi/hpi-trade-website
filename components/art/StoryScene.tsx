import type { SVGProps } from "react";

/**
 * Painterly editorial scene — a stylised Karité tree under a soft sun
 * standing in for a photograph. Pure SVG with gradients and warmth.
 */
export function StoryScene({ id = "story", ...props }: SVGProps<SVGSVGElement> & { id?: string }) {
  const sky = `${id}-sky`;
  const ground = `${id}-ground`;
  const sun = `${id}-sun`;
  const haze = `${id}-haze`;

  return (
    <svg viewBox="0 0 480 600" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9efd9" />
          <stop offset="0.55" stopColor="#e8ddc9" />
          <stop offset="1" stopColor="#bfc9ab" />
        </linearGradient>
        <linearGradient id={ground} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a4b190" />
          <stop offset="1" stopColor="#4A5C3A" />
        </linearGradient>
        <radialGradient id={sun} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fbf3df" />
          <stop offset="0.4" stopColor="#e5cbb0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#e5cbb0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={haze} cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor="#f5f1e8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f5f1e8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="480" height="600" fill={`url(#${sky})`} />

      {/* Sun halo */}
      <circle cx="340" cy="200" r="220" fill={`url(#${sun})`} />
      <circle cx="340" cy="200" r="48" fill="#fbf3df" />

      {/* Distant hills */}
      <path d="M0 420 C 80 380, 160 420, 240 400 C 320 380, 400 420, 480 400 V 600 H 0 Z" fill="#bfc9ab" opacity="0.7" />
      <path d="M0 460 C 100 430, 180 470, 280 450 C 360 432, 420 466, 480 452 V 600 H 0 Z" fill="#a4b190" />

      {/* Ground */}
      <path d="M0 510 C 120 490, 240 520, 360 500 C 420 490, 460 510, 480 506 V 600 H 0 Z" fill={`url(#${ground})`} />

      {/* Karité tree silhouette */}
      <g transform="translate(150 240)">
        {/* Trunk */}
        <path d="M50 230 C 48 180, 56 120, 50 60 C 50 30, 60 20, 60 0" stroke="#4A2E1A" strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* Canopy */}
        <ellipse cx="60" cy="0" rx="78" ry="56" fill="#4A5C3A" />
        <ellipse cx="20" cy="-10" rx="38" ry="34" fill="#6B7E5A" />
        <ellipse cx="100" cy="-10" rx="42" ry="36" fill="#6B7E5A" />
        <ellipse cx="60" cy="-30" rx="44" ry="32" fill="#a4b190" />
        {/* Branches */}
        <path d="M50 60 L 24 38" stroke="#4A2E1A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M52 80 L 84 60" stroke="#4A2E1A" strokeWidth="2.5" strokeLinecap="round" />
        {/* Fallen nuts */}
        <circle cx="20" cy="240" r="4" fill="#5a3a20" />
        <circle cx="34" cy="248" r="3.5" fill="#7a4f30" />
        <circle cx="80" cy="244" r="4" fill="#5a3a20" />
      </g>

      {/* Birds */}
      <path d="M120 140 q 8 -6 16 0 q 8 -6 16 0" stroke="#2c3a26" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M180 110 q 6 -5 12 0 q 6 -5 12 0" stroke="#2c3a26" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* Atmospheric haze */}
      <rect width="480" height="600" fill={`url(#${haze})`} />
    </svg>
  );
}
