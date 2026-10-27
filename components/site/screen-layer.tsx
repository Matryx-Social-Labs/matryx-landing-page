"use client";

import { LiveScreen } from "./live-screen";
import type { SiteScreen } from "./screens";

/** One screen in a phone shell that cross-fades between several (`story-screen`): live, playing while it is the one shown. */
export function ScreenLayer({ screen, active }: { screen: SiteScreen; active: boolean }) {
  return (
    <div className={`story-screen absolute inset-0 ${active ? "is-active" : ""}`}>
      <LiveScreen live={screen.live} playing={active} />
    </div>
  );
}
