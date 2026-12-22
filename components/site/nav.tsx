"use client";

import { ArrowUpRight, Equal, X } from "lucide-react";
import { useEffect, useRef, type MouseEvent } from "react";
import { BLENDN_URL, PITCH_URL } from "@/lib/site";
import { Brand } from "./brand";

const LINKS = [
  { label: "Company", href: "#about" },
  { label: "Blend’n", href: "#blendn" },
  { label: "Organizers", href: "#organizers" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
  { label: "Investors", href: PITCH_URL, away: true },
];

const Away = () => <ArrowUpRight aria-hidden="true" className="h-4 w-4 flex-none" />;

/**
 * The site's bar, 80 px of night over whatever comes first on the page. Below 1024 px the links move into a native modal dialog,
 * which keeps focus inside, closes on Escape and hands focus back to its button.
 */
/** `home` is where the home page is, from a page that is not it. On the home page the links stay bare: with a path, a visitor who came with a query string would load the page again. */
export function SiteNav({ home = "" }: { home?: string }) {
  const menu = useRef<HTMLDialogElement>(null);

  // A menu left open while the window grows would keep the page inert behind nothing.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const closeOnLink = (event: MouseEvent<HTMLDialogElement>) => {
    if ((event.target as Element).closest("a")) menu.current?.close();
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-gutter focus:z-50 focus:bg-paper focus:px-5 focus:py-3 focus:font-bold focus:text-ink">
        Skip to content
      </a>
      <header id="top" className="on-night absolute inset-x-0 top-0 z-10 text-body text-night-text">
        <div className="wrap flex min-h-20 items-center gap-6">
          <Brand home={home} className="lg:max-xl:hidden" />
          <nav aria-label="Main" className="hidden flex-1 lg:block">
            <ul role="list" className="flex flex-wrap gap-x-[1.375rem] text-small font-bold whitespace-nowrap">
              {LINKS.map(({ label, href, away }) => (
                <li key={label}>
                  <a href={away ? href : home + href} className="link-alone">
                    {label}
                    {away ? <Away /> : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden lg:block">
            <a href={BLENDN_URL} className="btn btn-ember btn-small whitespace-nowrap">
              Get Blend’n <Away />
            </a>
          </div>
          <button type="button" aria-label="Open menu" aria-haspopup="dialog" className="-mr-3 ml-auto grid h-12 w-12 place-items-center lg:hidden" onClick={() => menu.current?.showModal()}>
            <Equal aria-hidden="true" className="h-7 w-7" />
          </button>
        </div>
      </header>

      <dialog ref={menu} aria-label="Menu" className="h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night text-body text-night-text" onClick={closeOnLink}>
        <div className="wrap flex h-20 items-center gap-6">
          <Brand home={home} />
          <button type="button" aria-label="Close menu" className="-mr-3 ml-auto grid h-12 w-12 place-items-center" onClick={() => menu.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Main" className="wrap grid gap-6 pt-2 pb-8">
          <ul role="list">
            {LINKS.map(({ label, href, away }) => (
              <li key={label} className="border-b border-rule">
                <a href={away ? href : home + href} className="link-alone min-h-13 w-full text-xl font-bold">
                  {label}
                  {away ? <Away /> : null}
                </a>
              </li>
            ))}
          </ul>
          <a href={BLENDN_URL} className="btn btn-ember">
            Get Blend’n <Away />
          </a>
        </nav>
      </dialog>
    </>
  );
}
