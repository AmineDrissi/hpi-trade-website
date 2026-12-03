import { Fragment } from "react";

const items = [
  ["100% Raw Shea", "Butter"],
  ["Vegan &", "Cruelty Free"],
  ["Hand-poured", "Small Batches"],
  ["From Ghana", "With Care"],
  ["Soothing Skin", "Rituals"],
];

export function Marquee() {
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-cream/10 bg-sage-950 py-6 text-cream"
    >
      <div className="flex w-max animate-marquee gap-16 whitespace-nowrap">
        {[0, 1].map((dup) => (
          <Fragment key={dup}>
            {items.map(([prefix, em], i) => (
              <span
                key={`${dup}-${i}`}
                className="inline-flex items-center gap-16 font-display text-[clamp(28px,4vw,54px)] font-light tracking-tight"
              >
                <span>
                  {prefix} <em className="font-italic text-rose-gold-light">{em}</em>
                </span>
                <span className="inline-block h-2 w-2 rounded-full bg-rose-gold" />
              </span>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
