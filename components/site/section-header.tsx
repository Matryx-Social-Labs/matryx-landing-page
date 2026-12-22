import type { ReactNode } from "react";

/** A section's heading, with what follows it beside it on a wide screen (5 parts to 7). */
export function SectionHeader({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="two-cols">
      <h2 className="text-balance text-h2">{title}</h2>
      {children ? <div className="grid max-w-[38rem] content-start gap-6 text-lede text-quiet [&_strong]:text-strong">{children}</div> : null}
    </div>
  );
}
