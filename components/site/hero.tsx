"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { BLENDN_URL } from "@/lib/site";
import { PhoneFrame } from "./phone-frame";
import { PulseLine } from "./pulse-line";
import { screens } from "./screens";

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
            Social discovery for the real world.
          </h1>
          <PulseLine className="mt-8 max-w-[760px]" ready={ready} />
          <p className="mt-9 max-w-[64ch] text-lg leading-8 text-ink-2 sm:text-xl">
            Matrix Social Labs is a company in Bengaluru building products that help people find what&apos;s on and meet the people who are there.
            Our flagship is <strong className="font-bold text-ink">Blend&apos;n</strong> — a way to approach someone at an event without the risk of being
            turned down, launching in India and Canada.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={BLENDN_URL} className="btn btn-ember">
              Get Blend&apos;n <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a href="#blendn" className="btn btn-outline">
              See what we&apos;re building
            </a>
          </div>
          <p className="mt-5 text-sm font-medium text-ink-2">Built in India, for a world that still believes in meeting in person.</p>
        </div>
        <div className="hidden min-[900px]:block">
          <PhoneFrame {...screens.pulse} sizes="300px" preload className="max-w-[300px] shadow-[0_30px_80px_-30px_rgb(20_17_14/45%)]" />
        </div>
      </div>
    </section>
  );
}
