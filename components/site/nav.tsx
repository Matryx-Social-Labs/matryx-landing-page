"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { BLENDN_URL, PITCH_URL } from "@/lib/site";

const navItems = [
  { label: "Company", href: "#about" },
  { label: "Blend'n", href: "#blendn" },
  { label: "Organizers", href: "#organizers" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

type Tone = "day" | "night";

function Brand({ onClick, tone = "day" }: { onClick?: () => void; tone?: Tone }) {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Matrix Social Labs home" onClick={onClick}>
      {/* The official exports: ink on paper, white on night. */}
      <img src={tone === "day" ? "/brand/msl-mark-ink.svg" : "/brand/msl-mark-white.svg"} alt="" width="40" height="40" className="h-10 w-10" />
      <span className="hidden truncate text-sm font-bold uppercase tracking-[0.12em] sm:block lg:hidden xl:block">Matrix Social Labs</span>
    </a>
  );
}

const BAR = "mx-auto flex h-20 max-w-[1240px] items-center gap-10 px-5 sm:px-6 lg:px-8";

/**
 * The night copy of the bar, drawn inside the split stage's night window: the
 * same layout in white, so the bar changes colour where night is. Decorative;
 * the stage marks it inert and aria-hidden.
 */
export function NightNav() {
  return (
    <div className={`${BAR} text-night-text`}>
      <Brand tone="night" />
      <div className="hidden items-center gap-5 lg:flex xl:gap-7">
        {navItems.map((item) => (
          <span key={item.href} className="nav-pulse-link whitespace-nowrap text-sm font-bold">
            {item.label}
          </span>
        ))}
      </div>
      <div className="ml-auto hidden items-center gap-5 lg:flex">
        <span className="nav-pulse-link whitespace-nowrap text-sm font-bold">Investors</span>
        <span className="btn btn-ember px-5 py-2.5 text-sm">
          Get Blend&apos;n <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Hand focus back to the menu button when the sheet closes (WCAG 2.4.3).
  useEffect(() => {
    if (wasOpen.current && !menuOpen) triggerRef.current?.focus();
    wasOpen.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Trap Tab inside the sheet while it is open.
  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const nodes = menuRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (!nodes || nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <header className="text-ink">
        <div className={BAR}>
          <Brand />
          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-pulse-link whitespace-nowrap text-sm font-bold text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto hidden items-center gap-5 lg:flex">
            <a href={PITCH_URL} className="nav-pulse-link whitespace-nowrap text-sm font-bold text-ink">
              Investors
            </a>
            <a href={BLENDN_URL} data-beat-trigger className="btn btn-ember px-5 py-2.5 text-sm">
              Get Blend&apos;n <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <button
            ref={triggerRef}
            type="button"
            className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Portalled: the bar lives inside the split stage's stacking context. */}
      {menuOpen ? createPortal(
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 min-h-dvh overflow-y-auto bg-paper px-5 py-5 text-ink lg:hidden"
          onKeyDown={onMenuKeyDown}
        >
          <div className="flex items-center justify-between">
            <Brand onClick={() => setMenuOpen(false)} />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile primary" className="mt-12 grid gap-7">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-pulse-link w-fit text-3xl font-bold" onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={PITCH_URL} className="nav-pulse-link w-fit text-3xl font-bold">
              Investors
            </a>
            <a href={BLENDN_URL} className="btn btn-ember mt-4 w-fit">
              Get Blend&apos;n <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </nav>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
