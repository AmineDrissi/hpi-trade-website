import type { SVGProps } from "react";

/**
 * Stylised leaf / flame echoing the HPI Trade Co wordmark.
 * Pure SVG used as the brand sigil throughout the site.
 */
export function LeafMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 120" fill="none" aria-hidden {...props}>
      <path
        d="M50 6 C 36 24, 28 50, 36 80 C 42 96, 50 110, 50 110 C 50 110, 58 96, 64 80 C 72 50, 64 24, 50 6 Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M50 110 V 22" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M50 38 C 56 36, 62 32, 64 26"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M50 56 C 56 55, 60 52, 62 48"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M50 74 C 55 73, 58 70, 60 67"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M50 38 C 44 36, 38 32, 36 26"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M50 56 C 44 55, 40 52, 38 48"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M50 74 C 45 73, 42 70, 40 67"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
