"use client";

import { useEffect, useState } from "react";

import { activeSectionFor } from "@/lib/active-section";

/** Where a section becomes current: 35% down the viewport. */
const ACTIVE_LINE = 0.35;

/**
 * The pitch chrome from the paper-ember shell: an ember progress bar that
 * fills with scroll, and a sticky mono index (01–13) that highlights the
 * section in view. Sections are found by id, so the page stays a plain
 * server component and this is the only client code on it.
 */
export function PitchRail({ sections }: { sections: { id: string; number: string; title: string }[] }) {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0);
      // A fixed line, not IntersectionObserver ratios: ratios are relative to
      // each section's own height and only arrive for sections that changed,
      // so neighbours took turns being "most visible" and the number flickered.
      const id = els[activeSectionFor(els.map((el) => el.getBoundingClientRect().top), window.innerHeight * ACTIVE_LINE)]?.id;
      if (id) setActive((current) => (current === id ? current : id));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 h-1 bg-night-surface" aria-hidden="true">
        <div className="ember-gradient h-full origin-left" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <aside className="sticky top-28 hidden h-[calc(100vh-8rem)] lg:block" aria-label="Pitch sections">
        <nav className="grid gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em]">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              title={s.title}
              aria-label={`${s.number} · ${s.title}`}
              aria-current={active === s.id ? "location" : undefined}
              className={`border-l py-1 pl-4 ${active === s.id ? "border-night-text text-night-text" : "border-night-line text-night-text-2"}`}
            >
              {s.number}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
