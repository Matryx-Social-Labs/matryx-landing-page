/**
 * The brand device: a hairline that carries one heartbeat.
 *
 * P wave (small bump) → QRS (sharp up, sharp down) → T wave (soft bump), so it
 * reads as an ECG beat and not as a stray tick. `ready` draws it once, left to
 * right (900 ms, see globals.css); `static` renders it fully drawn — used for
 * the section dividers, where motion would be noise.
 */
export function PulseLine({
  className = "",
  ready,
  isStatic,
  tone = "paper",
  beatAt = 0.66,
}: {
  className?: string;
  ready?: boolean;
  isStatic?: boolean;
  tone?: "paper" | "night";
  /** Where along the line the beat sits, 0–1. */
  beatAt?: number;
}) {
  const w = 760;
  const x = Math.round(w * beatAt);
  const d = [
    `M0 12H${x - 34}`,
    `L${x - 28} 12 L${x - 24} 9 L${x - 20} 12`, // P
    `L${x - 12} 12 L${x - 6} 1 L${x + 1} 23 L${x + 6} 12`, // QRS
    `L${x + 14} 12 L${x + 21} 9.5 L${x + 28} 12`, // T
    `H${w}`,
  ].join(" ");

  return (
    <svg
      className={`pulse-line h-6 w-full ${tone === "night" ? "text-night-line" : "text-paper-line"} ${className}`}
      viewBox={`0 0 ${w} 24`}
      preserveAspectRatio="none"
      aria-hidden="true"
      data-ready={ready ? "true" : "false"}
      data-static={isStatic ? "true" : "false"}
    >
      <g className="pulse-path">
        <path d={d} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

/** A static pulse line between two paper sections. Night sections use a hard edge instead. */
export function SectionDivider() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8" aria-hidden="true">
      <PulseLine isStatic beatAt={0.82} className="max-w-none" />
    </div>
  );
}
