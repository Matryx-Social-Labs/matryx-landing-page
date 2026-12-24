// The second half of check:dead-code. knip never asks why a leftover is allowed, and its
// --suppress-all would allow any new one: here each line needs a reason, and the list never
// grows. Run: npm run check:dead-code
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const LEFTOVERS = 2; // lower it when one is deleted, never raise it

const { suppressions } = JSON.parse(readFileSync(".knip-suppressions.production.json", "utf8"));
const leftovers = Object.values(suppressions).flatMap((kinds) => Object.values(kinds)).flatMap((names) => Object.entries(names));

const silent = leftovers.filter(([, { reason }]) => !reason?.trim()).map(([name]) => name);
assert.deepEqual(silent, [], `no reason given for ${silent.join(", ")}`);
assert.equal(leftovers.length, LEFTOVERS, `${leftovers.length} leftovers in the list, LEFTOVERS says ${LEFTOVERS}`);
console.log(`ok: ${LEFTOVERS} leftovers, each with its reason`);
