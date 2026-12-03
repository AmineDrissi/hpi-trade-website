"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { RevealText } from "@/components/ui/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { OrganicBlob } from "@/components/art/OrganicBlob";
import { Sigil } from "@/components/art/Sigil";
import { HeroRitualScene, ProductIllustration } from "@/components/art/HpiVisuals";

export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 0.84], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[radial-gradient(circle_at_18%_16%,#FBF8F1_0%,#F5F1E8_25%,#E9DDC8_62%,#C9D2B9_100%)] px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pb-20 lg:pt-32"
    >
      <div className="soft-grid absolute inset-0 opacity-40" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-paper/95 to-transparent" aria-hidden />
      <OrganicBlob
        className="absolute -right-44 -top-36 h-[780px] w-[780px] opacity-80"
        from="#F1D9BE"
        to="#9FB090"
        id="hero-blob-a"
      />
      <OrganicBlob
        className="absolute -bottom-52 -left-48 h-[680px] w-[680px] opacity-58"
        from="#6B7E5A"
        to="#E5CBB0"
        id="hero-blob-b"
      />

      <motion.div
        style={{ opacity }}
        className="relative z-[2] mx-auto grid w-full max-w-[1600px] items-center gap-12 lg:grid-cols-[0.94fr_1.06fr]"
      >
        <motion.div style={{ y: copyY }} className="max-w-[900px]">
          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.34em] text-sage-700 sm:text-[11px]"
          >
            <span className="block h-px w-12 bg-sage-700" />
            <span>Botanical care / Ghanaian shea / Modern ritual</span>
          </motion.div>

          <h1 className="font-display text-[clamp(50px,9vw,132px)] font-light leading-[0.98] tracking-[-0.052em] text-sage-950">
            <RevealText className="block" emphasise={["beauty,"]} delay={0.42}>
              Pure beauty,
            </RevealText>
            <RevealText className="block" delay={0.52}>
              rooted in
            </RevealText>
            <RevealText className="block pl-[0.03em] sm:pl-[0.16em]" emphasise={["nature."]} delay={0.62}>
              nature.
            </RevealText>
          </h1>

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,390px)_1fr] lg:items-end">
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[460px] text-[15px] leading-[1.85] text-sage-700 sm:text-[17px]"
            >
              A bespoke digital world for HPI Trade Co: realistic product photography, warm
              botanical textures, and slow luxury motion built to feel calm, memorable, and
              unmistakably owned.
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="a"
                href="#collection"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-sage-900 px-8 py-5 text-[11px] uppercase tracking-[0.2em] text-cream shadow-[0_20px_60px_rgba(44,58,38,0.2)]"
              >
                <span className="absolute inset-0 -z-10 translate-y-full bg-rose-gold transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-y-0" />
                <span className="relative whitespace-nowrap">Explore rituals</span>
                <span className="relative text-sm tracking-normal transition-transform duration-500 group-hover:translate-x-1">
                  -&gt;
                </span>
              </MagneticButton>

              <a
                href="#composition"
                data-cursor="hover"
                className="rounded-full border border-sage-700/30 bg-paper/42 px-6 py-4 text-[11px] uppercase tracking-[0.2em] text-sage-700 backdrop-blur-xl transition-colors duration-300 hover:bg-paper"
              >
                Ingredient science
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid max-w-[710px] grid-cols-3 border-y border-sage-700/15 py-6 text-sage-900"
          >
            {[
              ["03", "Ritual forms"],
              ["01", "Visual system"],
              ["100%", "Brand-owned"],
            ].map(([value, label]) => (
              <div key={label} className="pr-4">
                <div className="font-display text-[clamp(30px,4vw,58px)] font-light leading-none tracking-[-0.04em]">
                  {value}
                </div>
                <div className="mt-2 text-[9px] uppercase tracking-[0.24em] text-sage-700 sm:text-[10px]">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: stageY, scale: stageScale }}
          className="relative min-h-[560px] lg:min-h-[760px]"
        >
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.25, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-sheen relative ml-auto mt-2 aspect-[0.82] w-full max-w-[620px] overflow-hidden rounded-[52px] border border-white/70 bg-cream shadow-[0_48px_140px_rgba(74,92,58,0.24)]"
          >
            <HeroRitualScene className="h-full w-full" />
            <div className="absolute left-6 top-6 rounded-full border border-white/70 bg-paper/70 px-5 py-3 text-[10px] uppercase tracking-[0.24em] text-sage-700 backdrop-blur-xl">
              Product photography
            </div>
          </motion.div>

          <div className="absolute right-1 top-3 z-10 hidden h-[142px] w-[142px] items-center justify-center rounded-full border border-sage-700/20 bg-paper/52 backdrop-blur-xl md:flex">
            <Sigil
              text="HPI TRADE CO / PURE SHEA / BOTANICAL BEAUTY / "
              className="absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)] animate-spin-slow text-sage-700"
            />
            <span className="font-italic text-[42px] text-soft-brown">h</span>
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 5 }}
            transition={{ duration: 1.1, delay: 1.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-16 right-0 z-30 w-[210px] overflow-hidden rounded-[30px] border border-white/70 bg-paper/82 p-3 shadow-[0_24px_80px_rgba(44,58,38,0.22)] backdrop-blur-2xl sm:w-[270px]"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-cream">
              <ProductIllustration variant="butter" id="hero-mini-butter" className="h-full w-full" />
            </div>
            <p className="px-2 pb-1 pt-4 font-display text-[22px] font-light leading-[1.05] text-sage-900">
              Raw shea, photographed as a premium ritual.
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0, y: 0, rotate: -6 }}
            transition={{ duration: 1.1, delay: 1.95, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-0 left-4 z-20 hidden w-[230px] overflow-hidden rounded-[32px] border border-white/60 bg-sage-950 p-3 text-cream shadow-[0_24px_90px_rgba(27,31,24,0.3)] md:block"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
              <ProductIllustration variant="oil" id="hero-mini-oil" className="h-full w-full" />
            </div>
            <p className="px-2 pb-1 pt-4 text-[11px] uppercase tracking-[0.22em] text-cream/75">
              Scent / amber / quiet woods
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-8 left-1/2 z-[5] hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-sage-700 sm:flex"
      >
        <span>Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-sage-700/30">
          <span className="absolute inset-x-0 -top-full block h-3/5 animate-scroll-cue bg-sage-700" />
        </span>
      </motion.div>
    </section>
  );
}
