"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { phoneShell } from "./phone-frame";

/**
 * "Paper by day, ember by night", as a stage. The company speaks on paper; the
 * product lives at night; the cut sits at 56%.
 *
 * The night half is a window laid over the paper half. Inside it, a
 * counter-translated copy of the day content is drawn in white (`night`), so
 * the headline is ink where it is day and white where it is night, and the
 * colour boundary is wherever the cut is: on the entrance sweep, and as the
 * cut slides left when the stage scrolls out (night takes the page). Moving
 * the cut is two opposite translateX transforms; the copy is `inert` and
 * aria-hidden, so assistive tech reads one heading.
 *
 * Below 1024 px the cut turns horizontal and runs through the headline,
 * just above its last line (measured from the element marked
 * data-cut-anchor), so the last line is white on night and the lede, the
 * CTAs and the phone sit on night below it.
 */

// The copy and phone columns, shared by the day layer and the night copy so
// the two stay aligned to the pixel. On narrow screens the phone column ends
// 88 px above the stage's bottom: the seam's line, which the phone stands on.
const COPY_COL = "relative pt-10 lg:self-center lg:pt-0";
const PHONE_COL = "-mx-5 mt-12 px-5 pb-[88px] sm:-mx-6 sm:px-6 lg:m-0 lg:p-0";

const STAGE_GRID =
  "mx-auto grid max-w-[1240px] px-5 sm:px-6 lg:min-h-[740px] lg:grid-cols-[minmax(0,1fr)_260px] xl:min-h-[780px] xl:grid-cols-[minmax(0,1fr)_300px] lg:items-end lg:gap-16 lg:px-8 lg:pb-[88px]";

// The phone column: 250 px on phones, 260 px at 1024, 300 px from 1280.
const PHONE_SHADOW = "shadow-[0_50px_120px_-30px_rgb(0_0_0/80%)]";
const PHONE_W = "w-full max-w-[250px] lg:max-w-[260px] xl:max-w-[300px]";

type Screen = { src: string; alt: string };

export function SplitStage({
  id,
  dayBar,
  nightBar,
  day,
  night,
  screens,
  seam = true,
}: {
  id?: string;
  dayBar?: ReactNode;
  nightBar?: ReactNode;
  day: ReactNode;
  night: ReactNode;
  screens: readonly Screen[];
  seam?: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);

  // Narrow screens: put the horizontal cut exactly above the headline's last
  // line. CSS has an estimate for first paint; this replaces it once fonts are
  // in, and again whenever the stage resizes.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      const h = el.querySelector<HTMLElement>("[data-cut-anchor]");
      if (wide.matches || !h) {
        el.style.removeProperty("--cut-y");
        return;
      }
      const line = parseFloat(getComputedStyle(h).lineHeight);
      const box = h.getBoundingClientRect();
      const lines = Math.max(1, Math.round(box.height / line));
      const cut = box.top - el.getBoundingClientRect().top + (lines - 1) * line;
      el.style.setProperty("--cut-y", `${Math.round(cut)}px`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    measure();
    return () => ro.disconnect();
  }, []);

  // Pointer light on the night side and a few degrees of phone tilt, lerped in
  // one rAF loop that stops when settled. Fine pointers only; never on touch,
  // never under reduced motion. Transform only.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    let frame = 0;
    const target = { x: 0.78, y: 0.55, tx: 0, ty: 0 };
    const now = { ...target };
    const step = () => {
      const k = 0.12;
      now.x += (target.x - now.x) * k;
      now.y += (target.y - now.y) * k;
      now.tx += (target.tx - now.tx) * k;
      now.ty += (target.ty - now.ty) * k;
      const r = el.getBoundingClientRect();
      if (light.current) light.current.style.transform = `translate3d(${now.x * r.width - 360}px, ${now.y * r.height - 360}px, 0)`;
      if (tilt.current) tilt.current.style.transform = `perspective(1000px) rotateX(${now.ty.toFixed(2)}deg) rotateY(${now.tx.toFixed(2)}deg)`;
      const settled = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) + Math.abs(target.tx - now.tx) + Math.abs(target.ty - now.ty) < 0.002;
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = (e.clientX - r.left) / r.width;
      target.y = (e.clientY - r.top) / r.height;
      const p = tilt.current?.getBoundingClientRect();
      if (p) {
        target.tx = Math.max(-1, Math.min(1, (e.clientX - (p.left + p.width / 2)) / 600)) * 6;
        target.ty = Math.max(-1, Math.min(1, -(e.clientY - (p.top + p.height / 2)) / 600)) * 6;
      }
      kick();
    };
    const onLeave = () => {
      Object.assign(target, { x: 0.78, y: 0.55, tx: 0, ty: 0 });
      kick();
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Scroll-out fallback where CSS scroll timelines are missing (Firefox, older
  // Safari): the same two transforms from a rAF loop, only while the stage is
  // on screen. Wide screens only; the window does not exist below 1024 px.
  useEffect(() => {
    const el = root.current;
    if (!el || CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / r.height));
      if (scroller.current) scroller.current.style.transform = `translateX(${-56 * p}%)`;
      if (counter.current) counter.current.style.transform = `translateX(${56 * p}%)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", onScroll, { passive: true });
      else window.removeEventListener("scroll", onScroll);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // A CTA marked data-beat-trigger makes the heartbeat jump while it is
  // hovered or focused.
  const beat = (on: boolean) => (e: { target: EventTarget }) => {
    if (!(e.target instanceof Element) || !e.target.closest("[data-beat-trigger]")) return;
    root.current?.setAttribute("data-beat", on ? "up" : "down");
  };

  const next = () => setShown((i) => (i + 1) % screens.length);
  const phoneScreens = screens.map((s, i) => (
    <Image
      key={s.src}
      src={s.src}
      alt={s.alt}
      aria-hidden={i !== shown}
      fill
      sizes="(min-width: 1280px) 300px, 260px"
      preload={i === 0}
      className={`story-screen object-cover object-top ${i === shown ? "is-active" : ""}`}
    />
  ));

  return (
    <section
      id={id}
      ref={root}
      className="stage-timeline relative isolate overflow-clip bg-paper"
      onPointerOver={beat(true)}
      onPointerOut={beat(false)}
      onFocus={beat(true)}
      onBlur={beat(false)}
    >
      {dayBar}
      <div className={STAGE_GRID}>
        <div className={COPY_COL}>{day}</div>
        <div className={`relative z-20 ${PHONE_COL}`}>
          <div className={`phone-in relative mx-auto ${PHONE_W}`}>
            {/* Contact shadow: the phone stands on the seam. */}
            <div className="absolute -bottom-2 left-1/2 h-4 w-[78%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-md" aria-hidden="true" />
            <div ref={tilt} className="split-phone">
              {screens.length > 1 ? (
                <button
                  type="button"
                  onClick={next}
                  className={`${phoneShell} block cursor-pointer ${PHONE_SHADOW}`}
                  aria-label={`Show the next Blend'n screen (${shown + 1} of ${screens.length})`}
                >
                  {phoneScreens}
                </button>
              ) : (
                // One screen: nothing to cycle, so no button, and its alt is read.
                <div className={`${phoneShell} ${PHONE_SHADOW}`}>{phoneScreens}</div>
              )}
            </div>
          </div>
        </div>
      </div>
      {seam ? <Seam tone="day" /> : null}

      {/* The night window. Decorative: the real, focusable content is the day layer. */}
      <div aria-hidden="true" inert className="pointer-events-none absolute inset-0 z-10">
        <div className="night-enter absolute inset-0">
          <div ref={scroller} className="night-scroll absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-night" />
            <div
              ref={light}
              className="absolute left-0 top-0 h-[720px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(255_144_109/22%),rgb(255_109_141/8%)_55%,transparent_75%)]"
              style={{ transform: "translate3d(calc(78vw - 360px), 40px, 0)" }}
            />
            <div className="night-enter-counter absolute inset-0">
              <div ref={counter} className="night-scroll-counter absolute inset-0">
                {nightBar}
                <div className={STAGE_GRID}>
                  <div className={COPY_COL}>{night}</div>
                  <div className={PHONE_COL}>
                    <div className={`mx-auto aspect-[9/19.5] ${PHONE_W}`} />
                  </div>
                </div>
                {seam ? <Seam tone="night" /> : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// The heartbeat seam, 88 px above the stage's bottom, where the phone stands.
// Wide: ink across the paper side, an ember beat just past the cut beside the
// phone, white across the night side. Narrow: the whole line is on night, so
// it is white with the beat near the left edge, clear of the phone.
function Seam({ tone }: { tone: "day" | "night" }) {
  const line = tone === "day" ? "var(--color-ink)" : "var(--color-night-text)";
  return (
    <>
      <svg
        className="seam pointer-events-none absolute inset-x-0 bottom-[58px] hidden h-[60px] w-full lg:block"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className="seg-day" pathLength={1} d="M0 30 H812" stroke={line} strokeWidth={3} />
        <g className="seam-spike">
          <path
            className="seg-beat"
            pathLength={1}
            d="M812 30 H846 L856 22 L866 30 L878 30 L890 3 L904 57 L916 30 L928 30 L938 24 L948 30 H972"
            stroke="var(--color-ember)"
            strokeWidth={3}
          />
        </g>
        <path className="seg-night" pathLength={1} d="M972 30 H1440" stroke={line} strokeWidth={3} />
      </svg>
      <svg
        className="seam pointer-events-none absolute inset-x-0 bottom-[68px] h-[40px] w-full lg:hidden"
        viewBox="0 0 390 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g className="seam-spike">
          <path className="seg-beat" pathLength={1} d="M0 20 H10 L16 14 L22 20 L28 20 L34 3 L42 37 L48 20 H54" stroke="var(--color-ember)" strokeWidth={2.5} />
        </g>
        <path className="seg-night" pathLength={1} d="M54 20 H390" stroke={line} strokeWidth={2.5} />
      </svg>
    </>
  );
}
