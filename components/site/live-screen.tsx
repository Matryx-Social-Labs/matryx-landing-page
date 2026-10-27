"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { LiveSpec } from "./screens";

// Client only, and only once near: the phone, its motion code and the map never weigh on the first load.
const LivePhoneView = dynamic(() => import("./live-phone-view"), { ssr: false });

/**
 * The map (maplibre-gl, the heaviest part) waits for the visitor's first scroll,
 * tap or key: the hero's phone is on screen at load, and until then the lit-map
 * still stands in, so the first load carries none of the map's work.
 */
let engaged = false;
const waiters = new Set<() => void>();
function useEngaged() {
  const [on, setOn] = useState(engaged);
  useEffect(() => {
    if (engaged) return;
    const done = () => setOn(true);
    waiters.add(done);
    if (waiters.size === 1) {
      const events = ["scroll", "pointerdown", "keydown", "wheel", "touchstart"] as const;
      const go = () => {
        engaged = true;
        events.forEach((e) => window.removeEventListener(e, go));
        waiters.forEach((w) => w());
        waiters.clear();
      };
      events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    }
    return () => void waiters.delete(done);
  }, []);
  return on;
}

/**
 * A live Blend'n screen filling its phone shell. Until it is near the viewport
 * (and while its code loads) the shell shows the night surface, so nothing moves.
 */
export function LiveScreen({ live, playing = true, className = "" }: { live: LiveSpec; playing?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const engagedNow = useEngaged();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nearBy = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "50% 0px" });
    const seen = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    nearBy.observe(el);
    seen.observe(el);
    return () => {
      nearBy.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`absolute inset-0 bg-phone-inner ${className}`}>
      {near ? <LivePhoneView live={live} playing={playing && inView} near={near && engagedNow} /> : null}
    </div>
  );
}
