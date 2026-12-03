import type { SVGProps } from "react";

/**
 * A circular text seal that slowly rotates (animation applied by parent).
 */
export function Sigil({
  text = "PURE · NATURAL · GHANAIAN · CRUELTY-FREE · EST 2024 · ",
  ...props
}: SVGProps<SVGSVGElement> & { text?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden {...props}>
      <defs>
        <path
          id="sigil-path"
          d="M 100, 100 m -78, 0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
        />
      </defs>
      <text fontFamily="serif" fontSize="11" letterSpacing="3" fill="currentColor">
        <textPath href="#sigil-path">{text.repeat(2)}</textPath>
      </text>
    </svg>
  );
}
