import { ArrowUpRight } from "lucide-react";
import { BLENDN_URL } from "@/lib/site";
import { stills } from "./screens";
import { SplitStage } from "./split-stage";

type Tone = "day" | "night";

const HEADLINE = "settle max-w-[11em] text-h1";

// One layout, drawn twice: in ink on paper (the real, focusable copy) and in
// white inside the night window. Only the day copy is a heading or a link.
function HeroCopy({ tone }: { tone: Tone }) {
  const day = tone === "day";
  const lede = (
    <>
      Matrix Social Labs is a Bengaluru company building products that help people find what’s on and meet the people who are there. Our flagship is{" "}
      <strong className={`font-bold ${day ? "text-ink" : "text-night-text"}`}>Blend’n</strong>, launching in India and Canada.
    </>
  );
  const ledeClass = `mt-6 max-w-[34rem] text-lede ${day ? "text-ink-2" : "text-night-text-2"}`;
  const primary = (
    <>
      Get Blend’n <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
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
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {day ? (
          <>
            <a href={BLENDN_URL} data-beat-trigger className="btn btn-ember">
              {primary}
            </a>
            <a href="#blendn" data-beat-trigger className="btn btn-outline">
              See what we’re building
            </a>
          </>
        ) : (
          <>
            <span className="btn btn-ember">{primary}</span>
            <span className="btn border-night-edge text-night-text">See what we’re building</span>
          </>
        )}
      </div>
    </>
  );
}

export function Hero() {
  return (
    <div className="stage-home">
      <SplitStage day={<HeroCopy tone="day" />} night={<HeroCopy tone="night" />} screens={[stills.pulse]} />
    </div>
  );
}
