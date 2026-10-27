"use client";

import Image from "next/image";
import { ArrowUpRight, Shuffle } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { BLENDN_URL } from "@/lib/site";
import { phoneShell } from "./phone-frame";
import { screens } from "./screens";

// Same shape as the app's room names: adjective + animal.
const ADJECTIVES = ["Cosmic", "Neon", "Quiet", "Velvet", "Electric", "Lucky", "Midnight", "Amber", "Brisk", "Golden"];
const ANIMALS = ["Panda", "Falcon", "Otter", "Heron", "Lynx", "Tiger", "Sparrow", "Fox", "Koala", "Wolf"];

function nextName(current: string): string {
  let name = current;
  while (name === current) {
    name = `${ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)]} ${ANIMALS[Math.floor(Math.random() * ANIMALS.length)]}`;
  }
  return name;
}

/**
 * Blend'n, the flagship, on the same paper | night cut as the hero: the four
 * steps of a night are a tablist on paper, and the phone on night shows the
 * step that is selected (cross-fade, 380 ms; under reduced motion a 160 ms fade
 * with no movement). Arrow keys, Home and End move between tabs.
 */
export function Flagship() {
  const [active, setActive] = useState(0);
  const [name, setName] = useState("Cosmic Panda");
  const [fading, setFading] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const shuffle = () => {
    setFading(true);
    window.setTimeout(() => {
      setName((current) => nextName(current));
      setFading(false);
    }, 200);
  };

  const steps: { title: string; body: ReactNode; screen: { src: string; alt: string } }[] = [
    { title: "Check in at the door.", body: "GPS, against the venue's geofence. Everyone in the room is really in the room.", screen: screens.tonight },
    {
      title: "Be somebody else for the night.",
      body: (
        <>
          You&apos;re <strong className="font-bold text-ink">{name}</strong> until you say otherwise. The room, the roster and the requests are all pseudonymous.
        </>
      ),
      screen: screens.room,
    },
    { title: "See what you share, not who they are.", body: "“You both picked Techno and Board games.” Never a face, never a percentage.", screen: screens.roster },
    { title: "Both say yes, then talk.", body: "A like returned, or a request accepted, is the only thing that opens a conversation.", screen: screens.bothSaidYes },
  ];

  const select = (i: number) => {
    const n = (i + steps.length) % steps.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: steps.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key]);
  };

  return (
    <section id="blendn" className="grid lg:grid-cols-[56fr_44fr]">
      <div className="order-2 bg-paper-2 px-5 py-16 sm:px-6 lg:order-1 lg:py-24 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-16">
        <h2 className="max-w-[11ch] font-display text-[clamp(2.75rem,5.4vw,5rem)] font-semibold leading-[0.95] tracking-[-0.02em] text-ink">
          Walk over. They already said yes.
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-8 text-ink-2">
          Blend&apos;n is our app for iPhone and Android. It shows you what&apos;s on in your city, then lets you meet the people at the event you&apos;re
          actually at. It isn&apos;t a skills problem. It&apos;s a permission problem.
        </p>

        <div role="tablist" aria-label="How Blend'n works" aria-orientation="vertical" className="mt-10 grid max-w-[560px] gap-1" onKeyDown={onKey}>
          {steps.map((step, i) => (
            <button
              key={step.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`step-tab-${i}`}
              aria-selected={active === i}
              aria-controls="step-panel"
              tabIndex={active === i ? 0 : -1}
              type="button"
              onClick={() => setActive(i)}
              className={`grid grid-cols-[2.25rem_1fr] items-baseline rounded-2xl px-4 py-3.5 text-left transition-[background-color,box-shadow] duration-200 ${
                active === i ? "bg-paper shadow-[0_1px_0_var(--color-paper-line),0_18px_40px_-24px_rgb(20_17_14/35%)]" : "hover:bg-paper/60"
              }`}
            >
              <span className={`font-mono text-xs font-bold ${active === i ? "text-ink" : "text-ink-2"}`}>
                {active === i ? <span className="mr-1 inline-block h-1.5 w-1.5 bg-ember align-middle" aria-hidden="true" /> : null}0{i + 1}
              </span>
              <span className={`font-display text-xl font-semibold leading-snug sm:text-2xl ${active === i ? "text-ink" : "text-ink-2"}`}>{step.title}</span>
            </button>
          ))}
        </div>
        <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} className="mt-4 max-w-[560px] px-4 pl-[3.25rem]">
          <p className="leading-7 text-ink-2 [overflow-wrap:anywhere]">{steps[active].body}</p>
          {active === 1 ? (
            <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-paper-line bg-paper px-3 py-2 text-sm text-ink-2">
              <span>Tonight you&apos;d be</span>
              <span className={`font-bold text-ink transition-opacity duration-200 motion-reduce:transition-none ${fading ? "opacity-0" : "opacity-100"}`} aria-live="polite">
                {name}
              </span>
              <button type="button" className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-paper-2" aria-label="Shuffle pseudonym" onClick={shuffle}>
                <Shuffle aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={BLENDN_URL} className="btn btn-ember">
            Get Blend&apos;n at blendn.app <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-2">Real screens, test data</p>
        </div>
      </div>

      <div className="relative order-1 flex items-center justify-center overflow-hidden bg-night px-5 py-16 lg:order-2 lg:py-24">
        <div className="absolute h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(255_144_109/22%),rgb(255_109_141/8%)_55%,transparent_75%)]" aria-hidden="true" />
        <div className={`${phoneShell} relative max-w-[250px] shadow-[0_50px_120px_-30px_rgb(0_0_0/80%)] lg:max-w-[300px]`}>
          {steps.map((step, i) => (
            <Image
              key={step.screen.src}
              src={step.screen.src}
              alt={step.screen.alt}
              aria-hidden={i !== active}
              fill
              sizes="(min-width: 1024px) 300px, 250px"
              className={`story-screen object-cover object-top ${i === active ? "is-active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const rules = [
  "GPS check-in is what makes attendance real. No manual check-in, no override.",
  "The room is pseudonymous by default.",
  "Mutual consent opens a conversation. Nothing else.",
  "Ratings you give about people go to moderation. The person rated never sees them.",
  "Check-in never turns you away.",
];

function Feature({ label, title, children }: { label: string; title: string; children: string }) {
  return (
    <article className="rounded-2xl border border-night-line bg-night-surface p-6">
      <p className="ember-text font-mono text-xs font-bold uppercase tracking-[0.12em]">{label}</p>
      <h3 className="mt-3 text-lg font-bold text-night-text">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-night-text-2">{children}</p>
    </article>
  );
}

export function RulesBand() {
  return (
    <section id="how" className="bg-night px-5 py-16 text-night-text sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.54fr_0.46fr]">
        <div>
          <h2 className="max-w-[16ch] font-display text-4xl font-semibold leading-tight sm:text-5xl">You can&apos;t catfish someone standing in the same room.</h2>
          <ul className="mt-8 grid gap-4 font-mono text-sm leading-6 text-night-text-2">
            {rules.map((rule) => (
              <li key={rule} className="grid grid-cols-[10px_1fr] gap-4">
                <span className="ember-gradient mt-2 h-2.5 w-2.5" aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-4">
          <Feature label="In the app" title="Crews and Blends">
            Go out as a crew of friends. When two crews, or a crew and one person, like each other at the same event, a Blend opens: a room just for
            them, until it closes. Nobody approaches alone.
          </Feature>
          <Feature label="In the app" title="Go Live">
            No event on? Go Live at a venue for 20, 45 or 60 minutes and see who else has. Nobody is visible who hasn&apos;t chosen to be.
          </Feature>
          <Feature label="Coming" title="Regulars">
            Venues will reward the people who keep coming back. It switches on venue by venue, when the venue turns it on.
          </Feature>
        </div>
      </div>
    </section>
  );
}
