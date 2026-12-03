"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import logo from "@/assets/logo.jpeg";
import { LeafMark } from "@/components/art/LeafMark";

export function Loader({ onComplete }: { onComplete?: () => void }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    let completed = false;
    const finish = () => {
      if (completed) return;
      completed = true;
      setDone(true);
      onComplete?.();
    };
    const fallbackId = window.setTimeout(finish, 3200);

    const ctx = gsap.context(() => {
      gsap.set(".loader-letter", { opacity: 0, y: 12 });
      gsap.set(".loader-logo", { opacity: 0, scale: 0.86, filter: "blur(8px)" });
      gsap.set(".loader-leaf path", {
        strokeDasharray: 600,
        strokeDashoffset: 600,
      });

      const tl = gsap.timeline({
        onComplete: finish,
      });

      tl.to(".loader-logo", {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1,
        ease: "expo.out",
      });

      tl.to(
        ".loader-letter",
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: "power2.out",
        },
        0.2,
      );

      tl.to(
        ".loader-leaf path",
        {
          strokeDashoffset: 0,
          duration: 1.6,
          stagger: 0.04,
          ease: "power2.inOut",
        },
        0.25,
      );

      const counterValue = { value: 0 };
      tl.to(
        counterValue,
        {
          value: 100,
          duration: 1.8,
          ease: "power1.inOut",
          onUpdate() {
            const v = Math.floor(counterValue.value);
            if (counterRef.current) {
              counterRef.current.textContent = v.toString().padStart(2, "0");
            }
            if (progressRef.current) {
              progressRef.current.style.width = `${v}%`;
            }
          },
        },
        0.25,
      );

      tl.to(root, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.16");
    }, root);

    return () => {
      window.clearTimeout(fallbackId);
      ctx.revert();
    };
  }, [onComplete]);

  if (done) return null;

  const letters = ["H", "P", "I", " ", "T", "R", "A", "D", "E", " ", "C", "O"];

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-paper"
    >
      <div className="loader-logo relative grid h-32 w-32 place-items-center overflow-hidden rounded-full border border-sage-700/10 bg-cream shadow-[0_24px_90px_rgba(44,58,38,0.12)]">
        <Image
          src={logo}
          alt="HPI Trade Co logo"
          fill
          sizes="128px"
          className="scale-[1.72] object-cover object-center"
          priority
        />
        <LeafMark className="loader-leaf absolute inset-7 h-[calc(100%-56px)] w-[calc(100%-56px)] text-sage-700/80 mix-blend-multiply" />
      </div>

      <div className="mt-8 flex font-display text-[14px] uppercase tracking-[0.5em] text-sage-700">
        {letters.map((l, i) => (
          <span key={i} className="loader-letter inline-block">
            {l === " " ? "\u00A0" : l}
          </span>
        ))}
      </div>

      <div className="relative mt-12 h-px w-[220px] overflow-hidden bg-sage-700/15">
        <span ref={progressRef} className="absolute left-0 top-0 block h-full w-0 bg-sage-700" />
      </div>

      <span
        ref={counterRef}
        className="absolute bottom-8 right-6 font-display text-[58px] font-light leading-none tracking-tight text-sage-700 sm:bottom-12 sm:right-12 sm:text-[80px]"
      >
        00
      </span>
    </div>
  );
}
