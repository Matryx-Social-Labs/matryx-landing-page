/** The official mark in white with the name beside it, on night. The name gives way to the links on a small laptop. */
export function Brand({ home = "", className = "" }: { home?: string; className?: string }) {
  return (
    <a href={`${home}#top`} aria-label="Matrix Social Labs home" className="flex min-h-11 items-center gap-3">
      <img src="/brand/msl-mark-white.svg" alt="" width={40} height={40} className="forced-colors:bg-night forced-colors:forced-color-adjust-none" />
      <span className={`text-legal font-bold tracking-[0.1em] whitespace-nowrap uppercase max-[24rem]:text-xs max-[24rem]:tracking-[0.05em] ${className}`}>Matrix Social Labs</span>
    </a>
  );
}
