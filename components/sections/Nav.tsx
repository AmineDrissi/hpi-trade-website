"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import logo from "@/assets/logo.jpeg";
import { cn } from "@/lib/utils";

const links = [
  { label: "Our Story", href: "#story" },
  { label: "Collection", href: "#collection" },
  { label: "Ingredients", href: "#composition" },
  { label: "Sustainability", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.4 }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 text-sage-900 sm:px-6"
    >
      <div
        className={cn(
          "pointer-events-auto mx-auto flex max-w-[1580px] items-center justify-between gap-6 rounded-full border border-white/45 bg-paper/58 shadow-[0_18px_70px_rgba(44,58,38,0.09)] backdrop-blur-2xl transition-all duration-500",
          scrolled ? "px-4 py-2.5 sm:px-5" : "px-4 py-3.5 sm:px-6",
        )}
      >
        <a href="#" data-cursor="hover" className="group flex items-center gap-3">
          <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-sage-700/15 bg-cream shadow-inner">
            <Image
              src={logo}
              alt="HPI Trade Co logo"
              fill
              sizes="44px"
              className="scale-[1.62] object-cover object-center transition-transform duration-700 group-hover:scale-[1.74]"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[18px] font-medium tracking-[0.2em]">HPI</span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.34em] text-sage-700">
              Trade Co
            </span>
          </span>
        </a>

        <ul className="hidden gap-8 text-[11px] uppercase tracking-[0.2em] text-sage-700 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-cursor="hover"
                className="group relative inline-block py-2 transition-colors duration-300 hover:text-sage-950"
              >
                <span>{l.label}</span>
                <span className="absolute inset-x-0 bottom-0 block h-px w-0 bg-current transition-[width] duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          data-cursor="hover"
          className="group relative overflow-hidden rounded-full bg-sage-900 px-5 py-3 text-[10px] uppercase tracking-[0.23em] text-cream shadow-[0_12px_30px_rgba(44,58,38,0.18)]"
        >
          <span className="absolute inset-0 translate-y-full bg-rose-gold transition-transform duration-500 group-hover:translate-y-0" />
          <span className="relative">Preview</span>
        </a>
      </div>
    </motion.nav>
  );
}
