"use client";

import { useEffect, useState } from "react";
import { PhoneFrame } from "./phone-frame";
import { PulseLine } from "./pulse-line";

/**
 * The hero's right-hand object is the product at night, sitting on the
 * studio's paper — the whole "paper by day, ember by night" idea in one frame.
 *
 * It is a static composition in the app's own tokens, not a screenshot and
 * not a video: the only motion on the page is the pulse line, and the old
 * pitch-page phone (logo animation on a glass gradient) belongs to the brand
 * this redesign replaces. When the real captures land
 * (docs/SCREEN-CAPTURE-PROMPT.md) the composition is replaced by
 * <img src="/demo/match-card-screen.png"> inside the same frame — nothing
 * else moves.
 */
export function HeroPhone() {
  const rows: [string, string][] = [
    ["Cosmic Panda", "You both picked Techno · Board games"],
    ["Paper Fox", "You both picked Design · Pop-ups"],
    ["Midnight Otter", "You both picked Startups · Jazz"],
    ["Quiet Heron", "You both picked Film · Running"],
  ];
  return (
    <PhoneFrame className="max-w-[300px] shadow-[0_30px_80px_-30px_rgb(20_17_14/45%)]">
      <div className="flex h-full flex-col px-5 pb-6 pt-12 text-night-text">
        <div className="flex items-center justify-between border-b border-night-line pb-3 font-mono text-[0.62rem] font-bold uppercase tracking-[0.12em]">
          <span className="text-night-text-2">Tonight</span>
          <span className="ember-text">Checked in</span>
        </div>
        <p className="mt-7 text-[1.75rem] font-bold leading-none">Room is live.</p>
        <p className="mt-3 text-[0.8rem] leading-5 text-night-text-2">Only people inside the venue appear here.</p>
        <div className="mt-6 grid gap-2.5">
          {rows.map(([name, detail]) => (
            <div key={name} className="grid grid-cols-[auto_1fr] items-start gap-3 rounded-2xl border border-night-line bg-night-surface px-3.5 py-3">
              <span className="ember-gradient mt-1.5 h-2.5 w-2.5 rounded-full" aria-hidden="true" />
              <span>
                <span className="block text-sm font-bold">{name}</span>
                <span className="mt-0.5 block text-[0.72rem] leading-4 text-night-text-2">{detail}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto border-t border-night-line pt-4 text-center font-mono text-[0.62rem] font-bold uppercase tracking-[0.12em] text-night-text-2">
          Mutual yes opens chat
        </div>
      </div>
    </PhoneFrame>
  );
}

export function Hero() {
  const [ready, setReady] = useState(false);

  // Draw the pulse line only once the display face is in, so the beat lands
  // under the final H1 wrap rather than under the fallback serif's.
  useEffect(() => {
    let cancelled = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="top" className="overflow-hidden bg-paper px-5 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 min-[900px]:grid-cols-[minmax(0,1fr)_300px] min-[900px]:gap-16">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-2">
            Matrix Social Labs — Digital products with a heartbeat
          </p>
          <h1 className="mt-7 max-w-[12ch] font-display text-[3.05rem] font-semibold leading-[0.95] tracking-[-0.01em] text-ink sm:text-[5rem] lg:max-w-[16ch] lg:text-[5.65rem]">
            Walk over. They already said yes.
          </h1>
          <PulseLine className="mt-8 max-w-[760px]" ready={ready} />
          <p className="mt-9 max-w-[64ch] text-lg leading-8 text-ink-2 sm:text-xl">
            We&apos;re a startup studio in Bengaluru building products that help people meet in the real world. Our first:{" "}
            <strong className="font-bold text-ink">Blend&apos;n</strong> — a way to approach someone at an event without the risk of being turned down.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#how" className="btn btn-ember">
              See how Blend&apos;n works
            </a>
            <a href="#waitlist" className="btn btn-outline">
              Join the waitlist
            </a>
          </div>
          <p className="mt-5 text-sm font-medium text-ink-2">Built in India, for a world that still believes in meeting in person.</p>
        </div>
        <div className="hidden min-[900px]:block" aria-hidden="true">
          <HeroPhone />
        </div>
      </div>
    </section>
  );
}
