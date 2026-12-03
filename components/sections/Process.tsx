"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { BrandWorldVisual } from "@/components/art/HpiVisuals";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";

const steps = [
  {
    step: "01",
    title: "Source",
    text: "The shea origin is treated as a premium provenance story, not a generic natural-product claim.",
  },
  {
    step: "02",
    title: "Craft",
    text: "Soft cream texture, handmade batches, and warm botanical shapes establish the calming ritual.",
  },
  {
    step: "03",
    title: "Seal",
    text: "Packaging and logo moments are staged as luxury objects with a poised retail presence.",
  },
  {
    step: "04",
    title: "Glow",
    text: "Glass, amber oil, and skin-care cues expand HPI from one product into a full beauty house.",
  },
];

export function Process() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scaleX = useTransform(scrollYProgress, [0.18, 0.72], [0, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section
      ref={ref}
      id="process"
      className="relative overflow-hidden bg-paper px-5 py-24 sm:px-8 lg:px-12 lg:py-40"
    >
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-cream to-transparent" />
      <div className="relative mx-auto max-w-[1600px]">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <FadeIn>
              <div className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-rose-gold">
                <span className="block h-px w-12 bg-rose-gold" />
                <span>Sustainability and craft</span>
              </div>
            </FadeIn>

            <h2 className="font-display text-[clamp(46px,7vw,118px)] font-light leading-[0.9] tracking-[-0.055em] text-sage-900">
              <RevealText className="block" emphasise={["quiet"]} onScroll>
                A quiet process,
              </RevealText>
              <RevealText className="block" emphasise={["impact."]} onScroll delay={0.1}>
                visible impact.
              </RevealText>
            </h2>

            <FadeIn delay={0.2}>
              <p className="mt-8 max-w-[520px] text-[16px] leading-[1.85] text-sage-700">
                Each step is designed as a sensory proof point: source, craft, seal, and glow move
                from Ghanaian shea to a complete beauty ritual with clear premium intent.
              </p>
            </FadeIn>

            <motion.div style={{ y: imageY }} className="mt-12 grid grid-cols-2 gap-4">
              <div className="glass-sheen relative aspect-[4/5] overflow-hidden rounded-[34px] border border-sage-700/10 bg-cream">
                <BrandWorldVisual variant="source" id="process-source" className="h-full w-full" />
              </div>
              <div className="grid gap-4 pt-10">
                <div className="glass-sheen relative aspect-square overflow-hidden rounded-[34px] border border-sage-700/10 bg-cream">
                  <BrandWorldVisual variant="packaging" id="process-packaging" className="h-full w-full" />
                </div>
                <div className="glass-sheen relative aspect-[5/3] overflow-hidden rounded-[999px] border border-sage-700/10 bg-cream">
                  <BrandWorldVisual variant="vessel" id="process-vessel" className="h-full w-full" />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative rounded-[52px] border border-sage-700/10 bg-cream/70 p-5 shadow-[0_30px_100px_rgba(44,58,38,0.11)] sm:p-8 lg:p-10">
            <div className="absolute left-10 right-10 top-[88px] hidden h-px bg-sage-700/15 lg:block" />
            <motion.div
              style={{ scaleX }}
              className="absolute left-10 right-10 top-[88px] hidden h-px origin-left bg-sage-700 lg:block"
            />

            <div className="grid gap-6 lg:grid-cols-2">
              {steps.map((item, index) => (
                <FadeIn key={item.step} delay={index * 0.08}>
                  <article className="group min-h-[260px] rounded-[36px] border border-sage-700/10 bg-paper/70 p-7 transition-transform duration-500 hover:-translate-y-2">
                    <div className="mb-10 flex items-center justify-between gap-4">
                      <span className="font-display text-[46px] font-light leading-none tracking-[-0.05em] text-sage-900/25">
                        {item.step}
                      </span>
                      <span className="h-4 w-4 rounded-full border border-sage-700 bg-cream transition-colors duration-300 group-hover:bg-sage-700" />
                    </div>
                    <h3 className="font-display text-[42px] font-light leading-none tracking-[-0.04em] text-sage-900">
                      {item.title}
                    </h3>
                    <p className="mt-5 text-[14px] leading-[1.75] text-sage-700">{item.text}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
