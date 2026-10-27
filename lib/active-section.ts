/**
 * Which section the reader is in: the last one whose top has reached `line`
 * (pixels from the top of the viewport), or the first when none has. `tops`
 * are each section's getBoundingClientRect().top, in page order. Monotonic in
 * scroll position, so the pitch rail cannot flicker between neighbours.
 */
export function activeSectionFor(tops: number[], line: number): number {
  let active = 0;
  tops.forEach((top, i) => {
    if (top <= line) active = i;
  });
  return active;
}
