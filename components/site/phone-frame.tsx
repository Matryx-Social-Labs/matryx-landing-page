import { LiveScreen } from "./live-screen";
import type { SiteScreen } from "./screens";

/** The phone's body: 9:19.5, night inner. Shared by the single frame and the screen story. */
// A real device body: a 7 px night-surface bezel with a hairline edge, so the
// screen reads as a phone (rounded corners and all) on paper and on night.
export const phoneShell =
  "relative mx-auto aspect-[9/19.5] w-full overflow-hidden rounded-[46px] border-[7px] border-night-surface bg-phone-inner ring-1 ring-white/15";

/**
 * A night-mode phone holding a live Blend'n screen (components/live-phone,
 * 402 × 874 pt, the same 9:19.5 as the frame). The screen draws its own status
 * bar and Dynamic Island; its label is what a screen reader hears.
 */
export function PhoneFrame({ screen, playing = true, className = "" }: { screen: SiteScreen; playing?: boolean; className?: string }) {
  return (
    <div role="img" aria-label={screen.label} className={`${phoneShell} ${className}`}>
      <LiveScreen live={screen.live} playing={playing} />
    </div>
  );
}
