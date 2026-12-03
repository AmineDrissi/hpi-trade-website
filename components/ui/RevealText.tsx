"use client";

import { useLayoutEffect, useRef, type ElementType } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type RevealTextProps = {
  /** The text to reveal. Each whitespace-separated token becomes its own masked word. */
  children: string;
  /** Element to render. */
  as?: ElementType;
  /** Additional class names applied to the container. */
  className?: string;
  /** Delay each word's animation. */
  stagger?: number;
  /** Animation duration in seconds. */
  duration?: number;
  /** Delay before the timeline starts. */
  delay?: number;
  /** Trigger on scroll instead of mount. */
  onScroll?: boolean;
  /** Words to italicise via the display-italic font. Pass exact strings. */
  emphasise?: string[];
};

/**
 * Splits a string into masked word spans and reveals each with a vertical shift.
 * Used for headlines and quotes throughout the site.
 */
export function RevealText({
  children,
  as: Tag = "span",
  className,
  stagger = 0.06,
  duration = 1.1,
  delay = 0,
  onScroll = false,
  emphasise = [],
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const inners = el.querySelectorAll<HTMLSpanElement>("[data-reveal-inner]");
    gsap.set(inners, { yPercent: 110 });

    const animate = () =>
      gsap.to(inners, {
        yPercent: 0,
        duration,
        delay,
        stagger,
        ease: "expo.out",
      });

    let trigger: ScrollTrigger | undefined;
    if (onScroll) {
      trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: animate,
      });
    } else {
      animate();
    }

    return () => {
      trigger?.kill();
    };
  }, [children, stagger, duration, delay, onScroll]);

  // Split the string into tokens, preserving whitespace.
  const tokens = children.split(/(\s+)/);

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {tokens.map((token, i) => {
        if (/^\s+$/.test(token)) return <span key={i}>{token}</span>;
        const italic = emphasise.includes(token);
        return (
          <span key={i} className="reveal-mask">
            <span data-reveal-inner className={italic ? "font-italic" : undefined}>
              {token}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
