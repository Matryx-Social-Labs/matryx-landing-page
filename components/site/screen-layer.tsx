import { Screen } from "./screen";
import type { SiteScreen } from "./screens";

/** One screen in a phone shell that cross-fades between several (`story-screen`). A live one plays while it is the one shown. */
export function ScreenLayer({ screen, active }: { screen: SiteScreen; active: boolean }) {
  return (
    <div className={`story-screen absolute inset-0 ${active ? "is-active" : ""}`}>
      <Screen screen={screen} playing={active} />
    </div>
  );
}
