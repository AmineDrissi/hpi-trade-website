"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ProductIllustration } from "@/components/art/HpiVisuals";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";

type Product = {
  id: string;
  index: string;
  name: string;
  italic: string;
  desc: string;
  price: string;
  blurb: string;
  accent: string;
  variant: "butter" | "creme" | "oil";
};

const products: Product[] = [
  {
    id: "shea",
    index: "No. 01",
    name: "Raw Shea",
    italic: "Butter",
    desc: "Single-origin Ghana shea / 200g",
    price: "$48",
    blurb: "A cream-soft jar concept with warm wood, shea kernels, and quiet botanical luxury.",
    accent: "#D6B17C",
    variant: "butter",
  },
  {
    id: "hand",
    index: "No. 02",
    name: "Hand",
    italic: "Creme",
    desc: "Daily hand ritual / 75ml",
    price: "$32",
    blurb: "A sculptural tube with sage glass, soft folds, and a refined apothecary posture.",
    accent: "#9FB090",
    variant: "creme",
  },
  {
    id: "fragrance",
    index: "No. 03",
    name: "Fragrance",
    italic: "Oils",
    desc: "Concentrated fragrance / 30ml",
    price: "$72",
    blurb: "A dark amber oil study with iridescent glass cues and a polished scent-world finish.",
    accent: "#8DC8D5",
    variant: "oil",
  },
];

function ProductCard({ p }: { p: Product }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const tx = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const ty = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const sheenX = useTransform(sx, [-0.5, 0.5], ["-42%", "42%"]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="hover"
      className="group relative"
    >
      <div className="glass-sheen relative mb-6 aspect-[3/4] overflow-hidden rounded-[42px] border border-sage-700/10 bg-cream shadow-[0_28px_90px_rgba(44,58,38,0.13)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,255,255,0.9),transparent_34%)]" />
        <motion.div
          style={{ x: tx, y: ty, rotateX, rotateY, transformPerspective: 900 }}
          className="absolute inset-[-6%] will-change-transform"
        >
          <ProductIllustration
            variant={p.variant}
            id={`collection-${p.id}`}
            className="h-full w-full transition-transform duration-700 group-hover:scale-[1.035]"
          />
        </motion.div>
        <motion.span
          style={{ x: sheenX }}
          className="pointer-events-none absolute -top-20 h-[140%] w-24 rotate-12 bg-white/20 blur-md"
        />

        <span className="absolute left-6 top-6 z-20 rounded-full border border-white/60 bg-paper/80 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-sage-700 backdrop-blur-xl">
          {p.index}
        </span>

        <div
          className="absolute right-5 top-5 h-28 w-28 rounded-full opacity-70 blur-2xl"
          style={{ backgroundColor: p.accent }}
        />

        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-sage-950/86 via-sage-950/18 to-transparent p-7 text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <p className="max-w-[300px] text-[14px] leading-[1.65] text-cream/88">{p.blurb}</p>
        </div>
      </div>

      <div className="flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display text-[28px] font-light leading-[1.05] tracking-[-0.02em] text-sage-900">
            {p.name} <em className="font-italic text-soft-brown">{p.italic}</em>
          </h3>
          <p className="mt-2 max-w-[300px] text-[13px] text-sage-700">{p.desc}</p>
        </div>
        <div className="whitespace-nowrap font-display text-[20px] text-sage-900">{p.price}</div>
      </div>

      <div className="mt-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-sage-700">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sage-700 transition-colors duration-300 group-hover:bg-sage-700 group-hover:text-cream">
          +
        </span>
        View ritual
      </div>
    </article>
  );
}

export function Collection() {
  return (
    <section
      id="collection"
      className="relative overflow-hidden bg-paper px-5 pb-24 pt-24 sm:px-8 sm:pt-32 lg:px-12 lg:pb-32 lg:pt-40"
    >
      <div className="absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-rose-gold-light/25 blur-3xl" />
      <header className="relative mx-auto mb-14 flex max-w-[1600px] flex-wrap items-end justify-between gap-10 lg:mb-20">
        <div>
          <FadeIn>
            <div className="mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-rose-gold">
              <span className="block h-px w-12 bg-rose-gold" />
              <span>Bespoke product photography</span>
            </div>
          </FadeIn>
          <h2 className="font-display text-[clamp(48px,7vw,128px)] font-light leading-[0.9] tracking-[-0.05em] text-sage-900">
            <RevealText emphasise={["collection"]} onScroll>
              The collection
            </RevealText>
          </h2>
        </div>
        <FadeIn delay={0.2}>
          <p className="max-w-[430px] text-left text-[15px] leading-[1.8] text-sage-700 lg:text-right">
            Each product carries a consistent custom visual language: realistic packaging, shea
            texture, glass, grain, and a controlled luxury palette.
          </p>
        </FadeIn>
      </header>

      <div className="relative mx-auto grid max-w-[1600px] gap-9 md:grid-cols-3">
        {products.map((p, i) => (
          <FadeIn key={p.id} delay={i * 0.12}>
            <ProductCard p={p} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
