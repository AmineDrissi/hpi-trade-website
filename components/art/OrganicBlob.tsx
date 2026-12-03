import type { SVGProps } from "react";

type OrganicBlobProps = SVGProps<SVGSVGElement> & {
  id?: string;
  from?: string;
  to?: string;
};

/**
 * Soft, asymmetric blob with a smooth gradient — used as ambient
 * decoration in hero/story atmospheres.
 */
export function OrganicBlob({
  id = "blob-a",
  from = "#A4B190",
  to = "#C9A07A",
  ...props
}: OrganicBlobProps) {
  const grad = `${id}-grad`;
  return (
    <svg viewBox="0 0 600 600" aria-hidden {...props}>
      <defs>
        <radialGradient id={grad} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor={from} stopOpacity="0.55" />
          <stop offset="1" stopColor={to} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M421 92 C 488 130, 544 196, 540 280 C 536 364, 484 430, 412 472 C 340 514, 240 528, 174 488 C 108 448, 70 364, 78 282 C 86 200, 138 124, 218 86 C 298 48, 354 54, 421 92 Z"
        fill={`url(#${grad})`}
      />
    </svg>
  );
}
