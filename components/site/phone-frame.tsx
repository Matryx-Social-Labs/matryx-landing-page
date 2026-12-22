import { Screen } from "./screen";
import type { SiteScreen } from "./screens";

/** The phone's body: 9:19.5, night inner. Shared by the single frame and the screen story. */
// A real device body: a 7 px night-surface bezel with a hairline edge, so the
// screen reads as a phone (rounded corners and all) on paper and on night.
export const phoneShell =
  "relative mx-auto aspect-[9/19.5] w-full overflow-hidden rounded-[46px] border-[7px] border-night-surface bg-phone-inner ring-1 ring-white/15";

/** A phone holding a real Blend’n screen, never a mock-up. Its label is what a screen reader hears. */
export function PhoneFrame({ screen, playing, className = "" }: { screen: SiteScreen; playing?: boolean; className?: string }) {
  return (
    <div role="img" aria-label={screen.label} className={`${phoneShell} ${className}`}>
      <Screen screen={screen} playing={playing} />
    </div>
  );
}
