import type { ReactNode } from "react";

/**
 * A night-mode phone. Empty frames carry a ghost step number until the real
 * screenshots land in public/demo/ (docs/SCREEN-CAPTURE-PROMPT.md); a frame
 * with children renders them edge to edge.
 */
export function PhoneFrame({
  number,
  children,
  className = "",
}: {
  number?: number;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto aspect-[9/19.5] w-full overflow-hidden rounded-[40px] border border-night-line bg-phone-inner ${className}`}
    >
      <div className="absolute left-1/2 top-4 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-notch" aria-hidden="true" />
      {children ?? (
        <div className="flex h-full items-center justify-center font-display text-8xl font-semibold text-step-ghost">{number}</div>
      )}
    </div>
  );
}
