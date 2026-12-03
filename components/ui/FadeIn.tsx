"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  duration?: number;
};

/**
 * One-shot reveal that triggers when the element enters the viewport.
 * Replaces ad-hoc IntersectionObserver code throughout the site.
 */
export function FadeIn({ children, delay = 0, className, duration = 1 }: FadeInProps) {
  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true, margin: "-15%" }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
