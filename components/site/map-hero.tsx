import type { ReactNode } from "react";
import { preload } from "react-dom";

// The map is the largest thing on the first screen, so the page asks for it before
// anything else, and a small screen asks only for the part it shows (84% by 64% of the square).
const MAP = "/map/bengaluru";
const FILES = [
  { media: "(width < 64rem)", srcSet: `${MAP}-phone-900.avif 900w, ${MAP}-phone-1536.avif 1536w`, sizes: "max(100vw, 31.5rem)" },
  { media: "(width >= 64rem)", srcSet: `${MAP}-960.avif 960w, ${MAP}-1920.avif 1920w, ${MAP}-2880.avif 2880w`, sizes: "60rem" },
];

/** Who made the map's data. It stands wherever the map does, and all three names are links (ODbL, OpenFreeMap, OpenMapTiles). */
export function MapCredit() {
  return (
    <>
      Map:{" "}
      <a className="link" href="https://openfreemap.org">
        OpenFreeMap
      </a>{" "}
      ©{" "}
      <a className="link" href="https://www.openmaptiles.org/">
        OpenMapTiles
      </a>{" "}
      ©{" "}
      <a className="link" href="https://www.openstreetmap.org/copyright">
        OpenStreetMap
      </a>{" "}
      contributors
    </>
  );
}

/**
 * The city at night, with the page's first words beside it (under it on a phone). The map
 * is a still from our own domain, never live tiles. Its light spreads once from one
 * building (`spread`). The credit is part of the frame, so the map cannot be shown
 * without it.
 */
export function MapHero({ label, children }: { label: string; children: ReactNode }) {
  for (const { media, srcSet, sizes } of FILES) preload(`${MAP}-960.avif`, { as: "image", type: "image/avif", media, imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
  return (
    <section data-map aria-label={label} className="relative grid overflow-clip bg-night text-night-text lg:min-h-[clamp(42rem,100svh,58rem)] lg:items-end">
      <div className="relative h-[max(24rem,62.5vw)] overflow-clip lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[min(56vw,60rem)]">
        <picture>
          {FILES.map((file) => (
            <source key={file.media} type="image/avif" {...file} />
          ))}
          <img
            src={`${MAP}-960.webp`}
            alt="A map of central Bengaluru at night. The buildings where something is on are lit. The events are invented."
            width={960}
            height={960}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <div className="dusk" />
        <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-night lg:bg-linear-to-l lg:from-66%" />
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-night from-20% to-transparent" />
      </div>
      <div className="wrap relative -mt-14 pb-12 lg:mt-0 lg:pt-32 lg:pb-22">
        <div className="grid justify-items-start gap-6 lg:max-w-[min(44rem,50vw)]">{children}</div>
        <p className="mt-6 text-small text-quiet lg:absolute lg:right-gutter lg:bottom-6 lg:mt-0 lg:bg-night lg:px-3 lg:py-1.5">
          The events on the map are invented. <MapCredit />
        </p>
      </div>
    </section>
  );
}
