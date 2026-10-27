"use client";

import "@/components/live-phone/app-source/tokens.css";
import "@/components/live-phone/live-phone.css";
import { animate, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LivePhone } from "@/components/live-phone/LivePhone";
import type { LiveSpec } from "./screens";

/** The live phone's screen, in points (402 × 874, iPhone 17 Pro). */
const SCREEN_W = 402;
/** A step plays from its start to its end over this long, scaled by how much of the step it shows. */
const PLAY_S = 3.2;
/**
 * One Blend'n screen, live (components/live-phone): the app's own tokens, words
 * and motion with invented data, inside the site's own phone shell. It plays its
 * part of the step whenever `playing` turns on; under reduced motion it shows
 * the part's end. Loaded on the client only (see live-screen.tsx).
 */
export default function LivePhoneView({ live, playing, near }: { live: LiveSpec; playing: boolean; near: boolean }) {
  const reduced = !!useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const progress = {
    find: useMotionValue(live.to),
    checkin: useMotionValue(live.to),
    room: useMotionValue(live.to),
    match: useMotionValue(live.to),
    plus: useMotionValue(live.to),
  };
  const screen = useMotionValue(0);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / SCREEN_W);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const value = progress[live.step];
    if (!playing || reduced) {
      value.set(live.to);
      return;
    }
    value.set(live.from);
    const controls = animate(value, live.to, { duration: PLAY_S * (live.to - live.from), ease: "linear" });
    return () => controls.stop();
  }, [playing, reduced, live.step, live.from, live.to]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    // A picture here, not a control: the phone plays itself, and its label is on the shell (`inert`: nothing inside takes focus or a tap).
    <div ref={box} className="absolute inset-0" aria-hidden="true" inert>
      {scale > 0 ? (
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: SCREEN_W, transform: `scale(${scale})` }}>
          <LivePhone bare steps={[live.step]} progress={progress} screen={screen} reduced={reduced} near={near} />
        </div>
      ) : null}
    </div>
  );
}
