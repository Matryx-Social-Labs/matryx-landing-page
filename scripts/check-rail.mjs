// The pitch rail's "which section is active" rule. Run: npm run check:rail
import assert from "node:assert/strict";
import { activeSectionFor } from "../lib/active-section.ts";

assert.equal(activeSectionFor([], 300), 0);
assert.equal(activeSectionFor([500, 1500, 2500], 300), 0, "none reached: the first");
assert.equal(activeSectionFor([-900, 200, 1200], 300), 1);
assert.equal(activeSectionFor([-900, 300, 1200], 300), 1, "exactly on the line counts");
assert.equal(activeSectionFor([-2000, -1000, -10], 300), 2, "past the end: the last");

// Scrolling down never steps backwards, whatever the section heights.
const heights = [400, 2600, 300, 1800, 250, 900];
const offsets = heights.map((_, i) => heights.slice(0, i).reduce((a, b) => a + b, 0));
let last = 0;
for (let y = 0; y <= 7000; y += 7) {
  const now = activeSectionFor(offsets.map((o) => o - y), 315);
  assert.ok(now >= last, `stepped back at scrollY ${y}: ${last} -> ${now}`);
  last = now;
}
assert.equal(last, heights.length - 1);
console.log("ok: the rail's active section is monotonic in scroll");
