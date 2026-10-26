"use client";

import { useEffect, useState } from "react";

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
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.12, 0.28, 0.5] },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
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
