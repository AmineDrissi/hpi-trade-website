"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type CursorVariant = "default" | "hover" | "text";

/**
 * Custom cursor with a small dot that follows the pointer with a trailing ring.
 * Variants are switched by reading `data-cursor` from the hovered element.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [enabled, setEnabled] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) {
      setEnabled(false);
      return;
    }

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("[data-cursor]");
      const value = interactive?.getAttribute("data-cursor") as CursorVariant | null;
      const tag = target?.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea") setVariant("text");
      else if (value === "hover") setVariant("hover");
      else setVariant("default");
    };

    let frameId: number;
    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.15;
      ring.y += (mouse.y - ring.y) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`;
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[9999] rounded-full transition-[width,height,background-color,border] duration-300",
          !visible && "opacity-0",
          variant === "default" && "h-2 w-2 bg-sage-700 mix-blend-difference",
          variant === "hover" && "h-12 w-12 border border-sage-700 bg-transparent",
          variant === "text" && "h-8 w-0.5 rounded-sm bg-sage-700",
        )}
      />
      <div
        ref={ringRef}
        aria-hidden
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[9998] h-10 w-10 rounded-full border border-sage-700/40 transition-opacity duration-300",
          !visible && "opacity-0",
          variant !== "default" && "opacity-0",
        )}
      />
    </>
  );
}
