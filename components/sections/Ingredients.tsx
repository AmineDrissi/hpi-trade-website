"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { IngredientConstellation } from "@/components/art/IngredientConstellation";
import { CompositionPoster } from "@/components/art/HpiVisuals";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";

export function Ingredients() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const posterY = useTransform(scrollYProgress, [0, 1], ["-5%", "7%"]);

  return (
    <section
      ref={ref}
      id="composition"
      className="relative overflow-hidden bg-sage-950 px-5 py-24 text-cream sm:px-8 lg:px-12 lg:py-40"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(201,160,122,0.32),transparent_34%),radial-gradient(circle_at_78%_48%,rgba(141,200,213,0.2),transparent_28%),linear-gradient(180deg,#1B1F18,#2C3A26)]" />
      <div className="soft-grid absolute inset-0 opacity-10" aria-hidden />

      <div className="relative mx-auto max-w-[1600px]">
        <header className="mb-14 grid gap-10 lg:mb-16 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <FadeIn>
              <div className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-rose-gold-light">
                <span className="block h-px w-12 bg-rose-gold-light" />
                <span>Natural composition</span>
              </div>
            </FadeIn>
            <h2 className="font-display text-[clamp(46px,7vw,124px)] font-light leading-[0.9] tracking-[-0.055em]">
              <RevealText className="block" emphasise={["inside"]} onScroll>
                What lives inside
              </RevealText>
              <RevealText className="block text-cream/72" emphasise={["glow."]} onScroll delay={0.1}>
                the glow.
              </RevealText>
            </h2>
          </div>
          <FadeIn delay={0.18}>
            <p className="max-w-[520px] text-[16px] leading-[1.85] text-cream/72">
              Shea butter is presented as a quiet science of softness: vitamins, fatty acids, and
              naturally soothing compounds arranged with the restraint of a luxury editorial spread.
            </p>
          </FadeIn>
        </header>

        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <motion.div
            style={{ y: posterY }}
            className="glass-sheen relative aspect-[4/5] overflow-hidden rounded-[46px] border border-white/12 bg-paper/8 p-3 shadow-[0_36px_120px_rgba(0,0,0,0.28)]"
          >
            <CompositionPoster className="h-full w-full" />
            <div className="absolute bottom-8 left-8 max-w-[270px] rounded-[28px] border border-white/15 bg-sage-950/48 p-5 backdrop-blur-xl">
              <p className="text-[10px] uppercase tracking-[0.3em] text-rose-gold-light">
                Ingredient still life
              </p>
              <p className="mt-3 text-[14px] leading-[1.7] text-cream/80">
                A calm composition study that makes product benefits feel tangible, elegant, and
                easy to understand.
              </p>
            </div>
          </motion.div>

          <IngredientConstellation />
        </div>
      </div>
    </section>
  );
}
