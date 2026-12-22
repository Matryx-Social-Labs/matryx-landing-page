import type { ReactNode } from "react";
import { PhoneFrame } from "./phone-frame";
import type { StillScreen } from "./screens";

// Lit windows: flat ember grounds with square corners, flush with each other. A lit
// window always means something is on, or works.
const LIT = ["bg-window-1", "bg-window-2", "bg-window-3"];

/** A claim in a lit window. Put two in a `WindowPair`; one more is one too many. */
export function WindowCard({ lit = 2, title, children }: { lit?: 1 | 2 | 3; title: string; children: ReactNode }) {
  return (
    <li className={`grid min-h-80 content-end gap-3 px-6 py-8 text-ink lg:min-h-[26rem] lg:p-12 ${LIT[lit - 1]}`}>
      <h3 className="text-balance text-claim">{title}</h3>
      <p className="max-w-[32rem]">{children}</p>
    </li>
  );
}

export function WindowPair({ children }: { children: ReactNode }) {
  return (
    <ul role="list" className="grid lg:grid-cols-[1.3fr_1fr]">
      {children}
    </ul>
  );
}

// Under the outer windows the words keep the page's margin, but never get less than 17rem: past 90rem that margin alone would eat the column.
const EDGE = ["lg:pl-[max(2rem,min(var(--spacing-side),100%_-_19rem))]", "", "lg:pr-[max(2rem,min(var(--spacing-side),100%_-_19rem))]"];
// In the taller window the phone at the bottom stands clear of the edge, so that what is over the event's card is cut off as it is in the lower one.
const CROP = { top: "items-start", middle: "items-center", bottom: "items-end lg:pb-16" };
export type Pane = { screen: StillScreen; crop: keyof typeof CROP; title: string; body: ReactNode };

/**
 * Three windows on one wall, edge to edge, on night. A phone stands in each, cut off
 * where the window ends. The windows come on one after another as the wall scrolls in
 * (`window-on`); the words under them are always lit.
 */
export function Panes({ panes }: { panes: readonly [Pane, Pane, Pane] }) {
  return (
    <ol role="list" className="wall grid lg:grid-cols-[1.3fr_1fr_1fr]">
      {panes.map(({ screen, crop, title, body }, i) => (
        // The words come first in the source, so that the picture is read as part of its own step.
        <li key={title} className="flex min-w-0 flex-col">
          <div className={`grid content-start gap-3 px-gutter pt-6 pb-12 lg:px-8 ${EDGE[i]}`}>
            <h3 className="text-balance text-h3">{title}</h3>
            <p className="max-w-[30rem] text-quiet">{body}</p>
          </div>
          <div className={`window order-first flex h-100 justify-center lg:h-128 ${LIT[i]} ${CROP[crop]}`}>
            <div className="w-68 flex-none lg:w-76">
              <PhoneFrame screen={screen} />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

const STATE = {
  built: { group: "sm:col-span-4", list: "sm:grid-cols-4", window: "bg-window-2" },
  testing: { group: "", list: "sm:grid-cols-1", window: "bg-linear-to-r from-window-2 from-50% to-night to-50%" },
  next: { group: "sm:col-span-3", list: "sm:grid-cols-3", window: "bg-night" },
};
export type StatusGroup = { state: keyof typeof STATE; title: string; items: readonly string[] };

/**
 * Where things stand, as a front of windows: lit when it works, half lit while it is in
 * testing, dark until it is next. The headings say the same in words.
 */
export function StatusWindows({ groups }: { groups: readonly StatusGroup[] }) {
  return (
    <div className="grid gap-x-2 gap-y-8 sm:grid-cols-4">
      {groups.map(({ state, title, items }) => (
        <div key={title} className={STATE[state].group}>
          <h3 className="text-h3">{title}</h3>
          <ul role="list" className={`mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(9.5rem,45%),1fr))] gap-x-2 gap-y-4 text-small ${STATE[state].list}`}>
            {items.map((item) => (
              <li key={item}>
                <span aria-hidden="true" className={`mb-2 block h-[clamp(3.5rem,6vw,5.5rem)] forced-color-adjust-none forced-colors:border forced-colors:border-[CanvasText] ${STATE[state].window}`} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
