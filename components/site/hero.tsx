import { ArrowUpRight } from "lucide-react";
import { BLENDN_URL } from "@/lib/site";
import { NightNav, SiteNav } from "./nav";
import { screens } from "./screens";
import { SplitStage } from "./split-stage";

type Tone = "day" | "night";

const HEADLINE = "settle max-w-[12ch] font-display text-[clamp(3.25rem,8.4vw,8rem)] font-semibold leading-[0.9] tracking-[-0.03em]";

// One layout, drawn twice: in ink on paper (the real, focusable copy) and in
// white inside the night window. Only the day copy is a heading or a link.
function HeroCopy({ tone }: { tone: Tone }) {
  const day = tone === "day";
  const lede = (
    <>
      Matrix Social Labs is a Bengaluru company building products that help people find what&apos;s on and meet the people who are there. Our flagship is{" "}
      <strong className={`font-bold ${day ? "text-ink" : "text-night-text"}`}>Blend&apos;n</strong>, launching in India and Canada.
    </>
  );
  const ledeClass = `mt-8 max-w-[32ch] text-lg leading-8 sm:text-xl ${day ? "text-ink-2" : "text-night-text-2"}`;
  const primary = (
    <>
      Get Blend&apos;n <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </>
  );
  return (
    <>
      {day ? (
        <h1 data-cut-anchor className={`${HEADLINE} text-ink`}>Social discovery for the real world.</h1>
      ) : (
        <p className={`${HEADLINE} text-night-text`}>Social discovery for the real world.</p>
      )}
      <p className={ledeClass}>{lede}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {day ? (
          <>
            <a href={BLENDN_URL} data-beat-trigger className="btn btn-ember">
              {primary}
            </a>
            <a href="#blendn" data-beat-trigger className="btn btn-outline">
              See what we&apos;re building
            </a>
          </>
        ) : (
          <>
            <span className="btn btn-ember">{primary}</span>
            <span className="btn border border-white/20 text-night-text">See what we&apos;re building</span>
          </>
        )}
      </div>
    </>
  );
}

export function Hero() {
  return (
    <SplitStage
      id="top"
      dayBar={<SiteNav />}
      nightBar={<NightNav />}
      day={<HeroCopy tone="day" />}
      night={<HeroCopy tone="night" />}
      screens={[screens.pulse, screens.places, screens.scene]}
    />
  );
}
