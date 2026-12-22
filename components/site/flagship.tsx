"use client";

import { ArrowUpRight, Shuffle } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { BLENDN_URL } from "@/lib/site";
import { phoneShell } from "./phone-frame";
import { ScreenLayer } from "./screen-layer";
import { stills, type StillScreen } from "./screens";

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
 * Blend’n, the flagship: the three steps of a night are a tablist on paper, and the
 * phone on night shows the step that is selected (cross-fade, 380 ms; under reduced
 * motion a 160 ms fade with no movement). The selected step is lit. Arrow keys, Home
 * and End move between tabs.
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

  const steps: { title: string; body: ReactNode; screen: StillScreen }[] = [
    {
      title: "Check in. Be somebody else for the night.",
      body: (
        <>
          GPS check-in at the door puts you in the room, so everyone there is really there. You’re{" "}
          <strong className="text-ink">{name}</strong> until you say otherwise. The room, the roster and the requests are all pseudonymous.
        </>
      ),
      screen: stills.room,
    },
    { title: "See what you share, not who they are.", body: "“Both into jazz.” What you share, never a face, never a percentage.", screen: stills.roster },
    { title: "Both say yes, then talk.", body: "A wave returned, or a request accepted, is the only thing that opens a conversation.", screen: stills.waved },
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
    <section id="blendn" className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="order-2 bg-paper-2 px-gutter py-section lg:order-1 lg:pr-16 lg:pl-side">
        <h2 className="text-balance text-h2">
          Walk over. They already said yes.
        </h2>
        <p className="mt-6 max-w-[38rem] text-lede text-quiet">
          Blend’n is our app. It shows you what’s on in your city, then lets you meet the people at the event you’re actually at. It isn’t a skills
          problem. It’s a permission problem.
        </p>

        <div role="tablist" aria-label="How Blend’n works" aria-orientation="vertical" className="mt-10 grid max-w-[35rem]" onKeyDown={onKey}>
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
              className={`border-t border-rule px-4 py-4 text-left text-h3 transition-[background-color] duration-quick ${active === i ? "bg-window-1 text-ink" : "text-quiet hover:bg-wash"}`}
            >
              {step.title}
            </button>
          ))}
        </div>
        <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} className="max-w-[35rem] border-t border-rule px-4 pt-4">
          <p className="text-quiet [overflow-wrap:anywhere]">{steps[active].body}</p>
          {active === 1 ? (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-quiet">
              <span>Tonight you’d be</span>
              <span className={`font-bold text-ink transition-opacity duration-quick ${fading ? "opacity-0" : "opacity-100"}`} aria-live="polite">
                {name}
              </span>
              <button type="button" className="link-icon text-ink" aria-label="Show another example" onClick={shuffle}>
                <Shuffle aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={BLENDN_URL} className="btn btn-ember">
            Get Blend’n at blendn.app <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <p className="text-small text-quiet">A preview of the app. The events and people are invented.</p>
        </div>
      </div>

      <div className="relative order-1 flex items-center justify-center overflow-hidden bg-night px-gutter py-section lg:order-2">
        <div className="absolute h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(255_144_109/22%),rgb(255_109_141/8%)_55%,transparent_75%)]" aria-hidden="true" />
        <div role="img" aria-label={steps[active].screen.label} className={`${phoneShell} relative max-w-[250px] shadow-[0_50px_120px_-30px_rgb(0_0_0/80%)] lg:max-w-[300px]`}>
          {steps.map((step, i) => (
            <ScreenLayer key={step.screen.label} screen={step.screen} active={i === active} />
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

const features: { title: string; status: string; body: string }[] = [
  {
    title: "Crews and Blends",
    status: "In the app",
    body: "Go out as a crew of friends. When two crews, or a crew and one person, wave at each other at the same event, a Blend opens: a room just for them, until it closes. Nobody approaches alone.",
  },
  {
    title: "Go Live",
    status: "In the app",
    body: "No event on? Go Live at a venue for 20, 45 or 60 minutes and see who else has. Nobody is visible who hasn’t chosen to be.",
  },
  {
    title: "Regulars",
    status: "Coming",
    body: "Venues will reward the people who keep coming back. It switches on venue by venue, when the venue turns it on.",
  },
];

export function RulesBand() {
  return (
    <section id="how" className="bg-night py-section text-night-text">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <h2 className="text-balance text-h2">You can’t catfish someone standing in the same room.</h2>
          <ul role="list" className="border-b border-rule">
            {rules.map((rule) => (
              <li key={rule} className="border-t border-rule py-4 text-xl leading-snug font-semibold">
                {rule}
              </li>
            ))}
          </ul>
        </div>
        <ul role="list" className="mt-18 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {features.map(({ title, status, body }) => (
            <li key={title}>
              <h3 className="text-h3">{title}</h3>
              <p className="mt-1 text-small font-bold text-ember-lit">{status}</p>
              <p className="mt-2 text-quiet">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
