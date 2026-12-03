"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";
import { Counter } from "@/components/ui/Counter";
import { BrandWorldVisual, OriginIllustration, ProductIllustration } from "@/components/art/HpiVisuals";

const stats: { value: number; suffix?: string; label: string }[] = [
  { value: 100, suffix: "%", label: "Natural" },
  { value: 48, label: "Hour batch" },
  { value: 6, label: "Hero ingredients" },
];

export function Story() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["10%", "-12%"]);

  return (
    <section
      ref={ref}
      id="story"
      className="relative overflow-hidden bg-paper px-5 py-24 sm:px-8 lg:px-12 lg:py-40"
    >
      <div className="absolute left-0 top-24 h-[520px] w-[520px] rounded-full bg-sage-100/50 blur-3xl" />
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-[1fr_1.02fr] lg:gap-[120px]">
        <div className="relative min-h-[560px] lg:min-h-[680px]">
          <motion.div
            style={{ y: imageY }}
            className="glass-sheen absolute inset-x-0 top-0 aspect-[4/5] overflow-hidden rounded-[48px] border border-sage-700/10 bg-cream shadow-[0_36px_100px_rgba(74,92,58,0.16)]"
          >
            <OriginIllustration className="h-full w-full" />
          </motion.div>

          <motion.div
            style={{ y: cardY }}
            className="absolute -bottom-3 right-0 w-[58%] overflow-hidden rounded-[36px] border border-white/70 bg-paper/82 p-3 shadow-[0_26px_80px_rgba(44,58,38,0.18)] backdrop-blur-2xl"
          >
            <div className="relative aspect-square overflow-hidden rounded-[28px]">
              <ProductIllustration variant="creme" id="story-creme" className="h-full w-full" />
            </div>
            <p className="px-2 pb-2 pt-4 text-[10px] uppercase tracking-[0.25em] text-sage-700">
              Product-led / photographed / ownable
            </p>
          </motion.div>

          <div className="absolute -left-7 bottom-12 hidden h-48 w-40 overflow-hidden rounded-full border border-sage-700/15 bg-cream/75 shadow-inner backdrop-blur-xl md:block">
            <BrandWorldVisual variant="source" id="story-source" className="h-full w-full" />
          </div>
        </div>

        <div className="relative">
          <FadeIn>
            <div className="mb-8 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-rose-gold">
              <span className="block h-px w-12 bg-rose-gold" />
              <span>Our origin</span>
            </div>
          </FadeIn>

          <h2 className="mb-8 font-display text-[clamp(42px,5.6vw,92px)] font-light leading-[0.95] tracking-[-0.045em] text-sage-900">
            <RevealText className="block" emphasise={["shea"]} onScroll stagger={0.05}>
              Where shea butter
            </RevealText>
            <RevealText className="block" emphasise={["beauty."]} onScroll stagger={0.05} delay={0.1}>
              meets beauty.
            </RevealText>
          </h2>

          <FadeIn delay={0.18}>
            <p className="mb-6 max-w-[570px] text-[17px] font-light leading-[1.85] text-sage-700">
              The story begins with shea at its source: warm landscape, harvested kernels, and a
              calm botanical rhythm that makes the product feel grounded, generous, and deeply
              sensory.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="mb-10 max-w-[570px] text-[17px] font-light leading-[1.85] text-sage-700">
              HPI is positioned as a beauty house with patience at its center: refined packaging,
              nourishing textures, and a visual world that can expand across care, fragrance, and
              ritual.
            </p>
          </FadeIn>

          <div className="mt-12 grid grid-cols-3 gap-5 border-t border-sage-700/20 pt-10 sm:gap-12">
            {stats.map((s, i) => (
              <FadeIn key={s.label} delay={0.1 * i}>
                <div className="font-display text-[clamp(38px,5vw,64px)] font-light leading-none tracking-[-0.05em] text-sage-900">
                  <Counter to={s.value} suffix={s.suffix ?? ""} />
                </div>
                <div className="mt-3 text-[10px] uppercase tracking-[0.22em] text-sage-700">
                  {s.label}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
