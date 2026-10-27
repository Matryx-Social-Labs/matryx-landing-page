"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Reveals its child once, the first time it scrolls into view (a clip-path
 * wipe up plus a 16 px rise, styles in globals.css). The hidden state is armed
 * from JS only for elements that start off screen, so without JS, under reduced
 * motion, or above the fold, the content is simply there.
 */
export function Reveal({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("portrait-reveal");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("is-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
