import type { ReactNode } from "react";

/** A section's heading, with what follows it beside it on a wide screen (5 parts to 7). */
export function SectionHeader({ title, id, children }: { title: ReactNode; id?: string; children?: ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
      <h2 id={id} className="text-balance text-h2">
        {title}
      </h2>
      {children ? <div className="grid max-w-[38rem] content-start gap-6 text-lede text-quiet [&_strong]:text-strong">{children}</div> : null}
    </div>
  );
}
