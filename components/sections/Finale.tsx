import Image from "next/image";
import logo from "@/assets/logo.jpeg";
import { HeroRitualScene, ProductIllustration } from "@/components/art/HpiVisuals";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Finale() {
  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden bg-sage-950 px-5 py-24 text-cream sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(201,160,122,0.32),transparent_26%),radial-gradient(circle_at_86%_68%,rgba(141,200,213,0.16),transparent_30%),linear-gradient(180deg,#2C3A26,#1B1F18_74%)]" />
      <div className="soft-grid absolute inset-0 opacity-10" aria-hidden />
      <HeroRitualScene className="absolute -right-24 bottom-0 h-[74vh] min-h-[540px] w-[520px] opacity-[0.13]" />

      <div className="relative mx-auto flex min-h-[76vh] max-w-[1500px] flex-col justify-between gap-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_420px] lg:items-start">
          <div>
            <FadeIn>
              <div className="mb-8 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-rose-gold-light">
                <span className="block h-px w-12 bg-rose-gold-light" />
                <span>Prototype close</span>
              </div>
            </FadeIn>
            <h2 className="font-display text-[clamp(54px,10vw,178px)] font-light leading-[0.85] tracking-[-0.065em]">
              <RevealText className="block" emphasise={["soft,"]} onScroll>
                Soft,
              </RevealText>
              <RevealText className="block" emphasise={["serious"]} onScroll delay={0.1}>
                serious beauty.
              </RevealText>
            </h2>
          </div>

          <FadeIn delay={0.2}>
            <div className="overflow-hidden rounded-[44px] border border-white/14 bg-paper/10 p-4 backdrop-blur-2xl">
              <div className="relative aspect-square overflow-hidden rounded-[34px] bg-cream">
                <Image
                  src={logo}
                  alt="HPI Trade Co logo"
                  fill
                  sizes="420px"
                  className="scale-[1.04] object-cover object-center"
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-[10px] uppercase tracking-[0.22em] text-cream/68">
                <span className="rounded-full border border-white/12 px-4 py-3">Ghana origin</span>
                <span className="rounded-full border border-white/12 px-4 py-3">Vegan care</span>
                <span className="rounded-full border border-white/12 px-4 py-3">Raw shea</span>
                <span className="rounded-full border border-white/12 px-4 py-3">Fragrance</span>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="grid gap-10 border-t border-white/12 pt-10 lg:grid-cols-[1fr_0.82fr] lg:items-end">
          <FadeIn delay={0.1}>
            <p className="max-w-[700px] text-[20px] font-light leading-[1.7] text-cream/72 sm:text-[26px]">
              HPI now arrives as a calm, botanical, premium beauty house with a visual language that
              feels owned from the first scroll to the final call to action.
            </p>
          </FadeIn>

          <div className="flex flex-wrap items-center gap-5 lg:justify-end">
            <MagneticButton
              as="a"
              href="mailto:hello@example.com"
              className="group relative overflow-hidden rounded-full bg-cream px-8 py-5 text-[11px] uppercase tracking-[0.22em] text-sage-950"
            >
              <span className="absolute inset-0 -z-10 translate-y-full bg-rose-gold transition-transform duration-700 group-hover:translate-y-0" />
              <span className="relative">Start the full build</span>
            </MagneticButton>

            <div className="glass-sheen relative h-20 w-20 overflow-hidden rounded-full border border-white/20 bg-cream/10">
              <ProductIllustration variant="oil" id="finale-oil-orb" className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
