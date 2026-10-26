import Image from "next/image";

/** The phone's body: 9:19.5, night inner. Shared by the single frame and the screen story. */
export const phoneShell = "relative mx-auto aspect-[9/19.5] w-full overflow-hidden rounded-[40px] border border-night-line bg-phone-inner";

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
