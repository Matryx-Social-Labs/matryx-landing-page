import { LiveScreen } from "./live-screen";
import type { SiteScreen } from "./screens";

/** What fills a phone: the screen's picture, or the live one. The frame around it carries the label. */
export function Screen({ screen, playing = true }: { screen: SiteScreen; playing?: boolean }) {
  if ("live" in screen) return <LiveScreen live={screen.live} playing={playing} />;
  const file = `/screens/${screen.still}`;
  return (
    <picture>
      {/* No phone on the site is drawn wider than 304 px. */}
      <source type="image/avif" srcSet={`${file}-320.avif 320w, ${file}-640.avif 640w, ${file}-960.avif 960w`} sizes="290px" />
      <img src={`${file}-640.webp`} alt="" width={640} height={1391} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );
}
