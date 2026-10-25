"use client";

import { Shuffle } from "lucide-react";
import { useState } from "react";
import { PhoneFrame } from "./phone-frame";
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

const rules = [
  "GPS check-in is what makes attendance real. No manual check-in, no override.",
  "The room is pseudonymous by default.",
  "Mutual consent opens a conversation. Nothing else.",
  "Ratings you give about people go to moderation. The person rated never sees them.",
  "Check-in never turns you away.",
];

function Coming({ label, title, children }: { label: string; title: string; children: string }) {
  return (
    <article className="rounded-2xl border border-night-line bg-night-surface p-6">
      <p className="ember-text font-mono text-xs font-bold uppercase tracking-[0.12em]">{label}</p>
      <h3 className="mt-3 text-lg font-bold text-night-text">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-night-text-2">{children}</p>
    </article>
  );
}

export function HowItWorks() {
  const [name, setName] = useState("Cosmic Panda");
  const [fading, setFading] = useState(false);

  const shuffle = () => {
    setFading(true);
    window.setTimeout(() => {
      setName((current) => nextName(current));
      setFading(false);
    }, 200);
  };

  const steps: [string, React.ReactNode, (typeof screens)[keyof typeof screens]][] = [
    ["Check in at the door.", "GPS, against the venue's geofence. Everyone in the room is really in the room.", screens.tonight],
    [
      "Be somebody else for the night.",
      <>
        You&apos;re <em className="not-italic ember-text font-bold">{name}</em> until you say otherwise. The room, the roster, the requests — all pseudonymous.
      </>,
      screens.room,
    ],
    ["See what you share, not who they are.", "“You both picked Techno and Board games.” Never a face, never a percentage.", screens.roster],
    ["Both say yes, then talk.", "A like returned, or a request accepted, is the only thing that opens a conversation.", screens.bothSaidYes],
  ];

  return (
    <section id="how" className="bg-night px-5 py-16 text-night-text sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-night-text-2">How Blend&apos;n works</p>
        <h2 className="mt-5 max-w-[780px] font-display text-4xl font-semibold leading-tight text-night-text sm:text-5xl lg:text-6xl">
          You can&apos;t catfish someone standing in the same room.
        </h2>

        <ol className="mt-12 grid list-none gap-6 p-0 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body, screen], i) => (
            <li key={title} className="flex flex-col gap-5">
              <PhoneFrame {...screen} sizes="190px" className="max-w-[190px]" />
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-night-text-2">0{i + 1}</p>
                {i === 1 ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-night-line bg-night-surface px-3 py-2 text-sm text-night-text-2">
                    <span>Tonight you&apos;d be</span>
                    <span className={`ember-text font-bold transition-opacity duration-200 motion-reduce:transition-none ${fading ? "opacity-0" : "opacity-100"}`} aria-live="polite">
                      {name}
                    </span>
                    <button
                      type="button"
                      className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full text-night-text hover:bg-night"
                      aria-label="Shuffle pseudonym"
                      onClick={shuffle}
                    >
                      <Shuffle aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
                <h3 className="mt-3 text-xl font-bold text-night-text">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-night-text-2">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 font-mono text-xs font-bold uppercase tracking-[0.12em] text-night-text-2">
          Real screens from the current test build. Events, pseudonyms and counts are test data.
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.54fr_0.46fr]">
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-night-text">The rules that don&apos;t bend</h3>
            <ul className="mt-6 grid gap-4 font-mono text-sm leading-6 text-night-text-2">
              {rules.map((rule) => (
                <li key={rule} className="grid grid-cols-[10px_1fr] gap-4">
                  <span className="ember-gradient mt-2 h-2.5 w-2.5" aria-hidden="true" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4">
            <Coming label="Coming" title="Groups">
              Check in with your friends. Two groups both opt in and the app tells you where the other one is. Nobody approaches alone.
            </Coming>
            <Coming label="Coming soon" title="Hotspots">
              Go Live at a venue for 20, 45 or 60 minutes and see who else has. Nobody is visible who hasn&apos;t chosen to be.
            </Coming>
          </div>
        </div>
      </div>
    </section>
  );
}
