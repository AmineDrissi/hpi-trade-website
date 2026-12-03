import type { SVGProps } from "react";

type GalleryCardProps = SVGProps<SVGSVGElement> & {
  id?: string;
  variant: "grove" | "kernel" | "smoke" | "vessel" | "cloth" | "harvest";
};

/**
 * Six abstract gradient compositions used as custom brand art.
 * Each variant has its own colour story and illustration treatment.
 */
export function GalleryCard({ id = "gc", variant, ...props }: GalleryCardProps) {
  const palettes: Record<GalleryCardProps["variant"], { bg: string[]; accent: string }> = {
    grove: { bg: ["#4A5C3A", "#2C3A26"], accent: "#a4b190" },
    kernel: { bg: ["#8B6F47", "#4A2E1A"], accent: "#d4a574" },
    smoke: { bg: ["#bfc9ab", "#8B6F47"], accent: "#fbf8f1" },
    vessel: { bg: ["#f5f1e8", "#bfc9ab"], accent: "#4A5C3A" },
    cloth: { bg: ["#e5cbb0", "#8B6F47"], accent: "#fbf8f1" },
    harvest: { bg: ["#d4a574", "#4A2E1A"], accent: "#fbf3df" },
  };
  const p = palettes[variant];
  const bg = `${id}-bg`;
  const accent = `${id}-accent`;

  return (
    <svg viewBox="0 0 400 540" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.bg[0]} />
          <stop offset="1" stopColor={p.bg[1]} />
        </linearGradient>
        <radialGradient id={accent} cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor={p.accent} stopOpacity="0.6" />
          <stop offset="1" stopColor={p.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="540" fill={`url(#${bg})`} />

      {variant === "grove" && (
        <>
          <ellipse cx="200" cy="300" rx="180" ry="120" fill={`url(#${accent})`} />
          <path d="M200 80 C 170 130, 160 200, 180 280 C 195 320, 200 340, 200 340 C 200 340, 205 320, 220 280 C 240 200, 230 130, 200 80 Z" fill="#a4b190" opacity="0.85" />
          <path d="M200 340 V 130" stroke="#fbf8f1" strokeWidth="1" opacity="0.6" />
        </>
      )}
      {variant === "kernel" && (
        <>
          <ellipse cx="200" cy="270" rx="200" ry="160" fill={`url(#${accent})`} />
          <ellipse cx="160" cy="280" rx="34" ry="46" fill="#5a3a20" />
          <ellipse cx="220" cy="300" rx="38" ry="50" fill="#7a4f30" />
          <ellipse cx="190" cy="350" rx="30" ry="40" fill="#5a3a20" opacity="0.85" />
        </>
      )}
      {variant === "smoke" && (
        <>
          <path d="M-20 360 C 100 280, 200 380, 300 320 C 380 270, 420 320, 420 320 V 540 H -20 Z" fill="#fbf8f1" opacity="0.35" />
          <path d="M-20 420 C 100 360, 200 440, 300 400 C 380 370, 420 400, 420 400 V 540 H -20 Z" fill="#fbf8f1" opacity="0.5" />
        </>
      )}
      {variant === "vessel" && (
        <>
          <ellipse cx="200" cy="300" rx="160" ry="100" fill={`url(#${accent})`} opacity="0.5" />
          <rect x="160" y="170" width="80" height="20" rx="3" fill="#4A5C3A" />
          <rect x="140" y="190" width="120" height="220" rx="6" fill="#fbf8f1" opacity="0.85" />
          <rect x="148" y="200" width="6" height="180" rx="3" fill="#fbf8f1" />
        </>
      )}
      {variant === "cloth" && (
        <>
          <path d="M0 100 Q 100 80, 200 110 T 400 100 V 200 Q 300 220, 200 190 T 0 200 Z" fill="#fbf8f1" opacity="0.55" />
          <path d="M0 240 Q 100 220, 200 250 T 400 240 V 340 Q 300 360, 200 330 T 0 340 Z" fill="#fbf8f1" opacity="0.4" />
          <path d="M0 380 Q 100 360, 200 390 T 400 380 V 480 Q 300 500, 200 470 T 0 480 Z" fill="#fbf8f1" opacity="0.3" />
        </>
      )}
      {variant === "harvest" && (
        <>
          <ellipse cx="200" cy="300" rx="220" ry="160" fill={`url(#${accent})`} />
          <path d="M120 320 C 130 280, 150 250, 180 240 C 210 230, 240 240, 260 270 C 280 300, 280 340, 250 360 C 220 380, 170 380, 140 360 C 120 348, 116 332, 120 320 Z" fill="#fbf3df" opacity="0.7" />
          <path d="M180 340 C 200 300, 230 290, 260 310" stroke="#8B6F47" strokeWidth="2" fill="none" />
        </>
      )}

      {/* Subtle film grain — fine line texture */}
      <g opacity="0.18" stroke="#fbf8f1" strokeWidth="0.4">
        {Array.from({ length: 28 }).map((_, i) => (
          <line key={i} x1="0" y1={i * 22} x2="400" y2={i * 22 + 4} />
        ))}
      </g>
    </svg>
  );
}
