import { MapHero } from "./map-hero";

export function Hero() {
  return (
    <MapHero label="Introduction">
      <p className="font-bold">Matrix Social Labs · Bengaluru</p>
      <h1 className="text-balance text-h1">It only counts if you’re both there.</h1>
      <p className="max-w-[38rem] text-lede text-quiet lg:max-w-[34rem]">
        Our app, Blend’n, opens a chat with the people at your event once you’ve checked in. It’s in beta on iPhone, Bengaluru first.
      </p>
      <div className="flex flex-wrap gap-x-6 gap-y-3 max-sm:w-full">
        <a href="#blendn" className="btn btn-ember max-sm:w-full">
          See how Blend’n works
        </a>
        <a href="#contact" className="btn btn-outline max-sm:w-full">
          Talk to us
        </a>
      </div>
    </MapHero>
  );
}
