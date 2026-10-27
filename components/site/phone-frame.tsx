import Image from "next/image";

/** The phone's body: 9:19.5, night inner. Shared by the single frame and the screen story. */
// A real device body: a 7 px night-surface bezel with a hairline edge, so the
// screen reads as a phone (rounded corners and all) on paper and on night.
export const phoneShell =
  "relative mx-auto aspect-[9/19.5] w-full overflow-hidden rounded-[46px] border-[7px] border-night-surface bg-phone-inner ring-1 ring-white/15";

/**
 * A night-mode phone holding a real Blend'n screen: an iOS capture from the
 * test-build drives (public/screens/, 640 px wide, 9:19.5 like the frame).
 * The capture carries its own status bar, so the frame draws no notch.
 */
export function PhoneFrame({
  src,
  alt,
  sizes,
  preload = false,
  className = "",
}: {
  src: string;
  alt: string;
  /** The frame's rendered width, so next/image serves the right file. */
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <div className={`${phoneShell} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
    </div>
  );
}
