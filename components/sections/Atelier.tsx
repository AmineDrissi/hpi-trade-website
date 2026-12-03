"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { BrandWorldVisual } from "@/components/art/HpiVisuals";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";

const cards = [
  { title: "Identity Mark", kicker: "Brand", variant: "identity" as const, tone: "bg-sage-950" },
  { title: "Shea Kernels", kicker: "Source", variant: "source" as const, tone: "bg-[#5b4f1f]" },
  { title: "Ritual Jar", kicker: "Texture", variant: "ritual" as const, tone: "bg-cream" },
  { title: "Glass Mood", kicker: "Color", variant: "vessel" as const, tone: "bg-[#dbe7ea]" },
  { title: "Box System", kicker: "Retail", variant: "packaging" as const, tone: "bg-warm-beige" },
  { title: "Amber Scent", kicker: "Fragrance", variant: "scent" as const, tone: "bg-sage-900" },
  { title: "Harvest Line", kicker: "Origin", variant: "harvest" as const, tone: "bg-soft-brown" },
  { title: "Skin Glow", kicker: "Care", variant: "skin" as const, tone: "bg-rose-gold-light" },
];

export function Atelier() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-24%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream px-5 py-24 sm:px-8 lg:px-12 lg:py-40">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(251,248,241,0.92),rgba(235,229,210,0.76)),radial-gradient(circle_at_70%_20%,rgba(141,200,213,0.2),transparent_25%)]" />
      <div className="relative mx-auto max-w-[1600px]">
        <header className="mb-14 grid gap-8 lg:mb-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <FadeIn>
              <div className="mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-sage-700">
                <span className="block h-px w-12 bg-sage-700" />
                <span>Design atmosphere</span>
              </div>
            </FadeIn>
            <h2 className="font-display text-[clamp(46px,7.4vw,132px)] font-light leading-[0.9] tracking-[-0.055em] text-sage-900">
              <RevealText className="block" emphasise={["signature"]} onScroll>
                A signature
              </RevealText>
              <RevealText className="block" emphasise={["world."]} onScroll delay={0.1}>
                beauty world.
              </RevealText>
            </h2>
          </div>
          <FadeIn delay={0.15}>
            <p className="max-w-[470px] text-[16px] leading-[1.85] text-sage-700">
              A controlled brand system of marks, jars, boxes, glass, kernels, origin, scent, and
              skin cues gives HPI a distinctive visual language from the very first glance.
            </p>
          </FadeIn>
        </header>
      </div>

      <motion.div style={{ x }} className="relative flex w-max gap-6 pb-4 will-change-transform">
        {cards.map((card, i) => (
          <motion.article
            key={`${card.title}-${i}`}
            initial={false}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -1 : 1 }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-10%" }}
            whileHover={{ y: -12, rotate: 0 }}
            data-cursor="hover"
            className={`glass-sheen group relative h-[560px] w-[360px] overflow-hidden rounded-[42px] border border-white/60 p-3 shadow-[0_30px_95px_rgba(44,58,38,0.16)] ${card.tone}`}
          >
            <div className="relative h-full overflow-hidden rounded-[32px]">
              <BrandWorldVisual
                id={`atelier-${card.variant}-${i}`}
                variant={card.variant}
                className="h-full w-full transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_38%,rgba(27,31,24,0.62))]" />
            </div>
            <div className="absolute bottom-8 left-8 right-8 text-cream">
              <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-cream/70">
                {card.kicker}
              </p>
              <h3 className="font-display text-[36px] font-light leading-[0.95] tracking-[-0.035em]">
                {card.title}
              </h3>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
