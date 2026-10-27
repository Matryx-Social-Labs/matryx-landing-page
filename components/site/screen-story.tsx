"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PhoneFrame, phoneShell } from "./phone-frame";

export type StoryStep = {
  title: string;
  body: ReactNode;
  screen: { src: string; alt: string };
  /** Extra interactive content under the step number (the pseudonym shuffle). */
  extra?: ReactNode;
};

const DESKTOP = "(min-width: 1024px)";

const tones = {
  night: {
    mono: "text-night-text-2",
    title: "text-night-text",
    body: "text-night-text-2",
    rail: "border-night-line",
    dot: "bg-night-line",
  },
  paper: {
    mono: "text-ink-2",
    title: "text-ink",
    body: "text-ink-2",
    rail: "border-paper-line",
    dot: "bg-paper-line",
  },
};

/**
 * Real app screens told as a story.
 *
 * Desktop: the steps scroll past a sticky phone, and the phone's screen
 * cross-fades (with a 12 px rise) to the step in the middle of the viewport.
 * This is the Apple product-page pattern; the swap is driven by an
 * IntersectionObserver, because CSS scroll timelines are still behind a flag
 * in Firefox.
 *
 * Mobile: the same list becomes a native swipe row with scroll snap, and the
 * dots under it tap to a step.
 *
 * Every step carries its own text, so nothing is told by motion alone. Under
 * reduced motion the swap is a short fade with no movement, and tap-scrolling
 * jumps instead of gliding.
 */
export function ScreenStory({ steps, label, tone = "night" }: { steps: StoryStep[]; label: string; tone?: keyof typeof tones }) {
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const t = tones[tone];

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    let observer: IntersectionObserver | undefined;
    const observe = () => {
      observer?.disconnect();
      setDesktop(query.matches);
      // A thin band through the middle of the viewport (desktop, vertical) or
      // of the swipe row (mobile, horizontal): whichever step crosses it is the
      // one on screen.
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
          }
        },
        query.matches ? { rootMargin: "-48% 0px -48% 0px" } : { root: listRef.current, rootMargin: "0px -48% 0px -48%" },
      );
      itemRefs.current.forEach((el) => el && observer?.observe(el));
    };
    observe();
    query.addEventListener("change", observe);
    return () => {
      observer?.disconnect();
      query.removeEventListener("change", observe);
    };
  }, []);

  const goTo = (i: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    itemRefs.current[i]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div className="min-w-0 lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
      <ol
        ref={listRef}
        aria-label={label}
        // The swipe row is a scroll region, so it takes keyboard focus on
        // mobile (arrow keys scroll it); on desktop the page scrolls instead.
        tabIndex={desktop ? undefined : 0}
        className="-mx-5 flex snap-x snap-mandatory list-none gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:block lg:overflow-visible lg:p-0"
      >
        {steps.map((step, i) => (
          <li
            key={step.title}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            data-step={i}
            className="w-[72%] max-w-[280px] shrink-0 snap-center lg:flex lg:min-h-[50vh] lg:w-auto lg:max-w-none lg:items-center"
          >
            <PhoneFrame {...step.screen} sizes="280px" className="max-w-[280px] lg:hidden" />
            <div
              className={`mt-5 border-l-2 pl-5 lg:mt-0 lg:max-w-[46ch] lg:pl-8 ${active === i ? "border-ember" : t.rail}`}
              aria-current={active === i ? "step" : undefined}
            >
              <p className={`font-mono text-xs font-bold uppercase tracking-[0.12em] ${t.mono}`}>
                0{i + 1} <span aria-hidden="true">/ 0{steps.length}</span>
              </p>
              {step.extra}
              <h3 className={`mt-3 text-xl font-bold lg:text-3xl ${t.title}`}>{step.title}</h3>
              <p className={`mt-3 text-sm leading-6 lg:text-base lg:leading-7 ${t.body}`}>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex justify-center gap-1 lg:hidden">
        {steps.map((step, i) => (
          // 24 px targets (WCAG 2.5.8) around a small visible dot.
          <button
            key={step.title}
            type="button"
            className="inline-flex h-6 w-6 items-center justify-center"
            aria-label={`Step ${i + 1}: ${step.title}`}
            aria-current={active === i ? "step" : undefined}
            onClick={() => goTo(i)}
          >
            <span className={`h-1.5 rounded-full transition-[width] duration-200 motion-reduce:transition-none ${active === i ? "w-5 bg-ember" : `w-1.5 ${t.dot}`}`} />
          </button>
        ))}
      </div>

      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-19rem)]">
          <div className={`${phoneShell} max-w-[280px] shadow-[0_30px_80px_-30px_rgb(0_0_0/60%)]`}>
            {steps.map((step, i) => (
              <Image
                key={step.title}
                src={step.screen.src}
                alt={step.screen.alt}
                aria-hidden={active !== i}
                fill
                sizes="280px"
                className={`story-screen object-cover object-top ${active === i ? "is-active" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
