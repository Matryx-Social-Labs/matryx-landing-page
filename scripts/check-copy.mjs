// The waitlist is gone and Blend'n+ is not sold (seo/07, SCRUM-1257). Reads the
// source and the build, so run it after `npm run build`. Run: npm run check:copy
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const PLUS = /Blend['’]n\+/;

const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => join(d.parentPath, d.name));
const withPlus = ["app", "components", "public"].flatMap(files).filter((f) => PLUS.test(readFileSync(f, "utf8")));
assert.deepEqual(withPlus, [], `Blend'n+ is still in: ${withPlus.join(", ")}`);

const routes = Object.values(JSON.parse(readFileSync(".next/app-path-routes-manifest.json", "utf8")));
assert.ok(routes.includes("/api/contact"), "no build output: run npm run build first");
assert.ok(!routes.includes("/api/waitlist"), "/api/waitlist is still in the build");

for (const page of [".next/server/app/index.html", "public/llms.txt"]) {
  const text = readFileSync(page, "utf8");
  assert.ok(!/waitlist/i.test(text), `${page} still mentions the waitlist`);
  assert.ok(!PLUS.test(text), `${page} still mentions Blend'n+`);
}
console.log("ok: no waitlist route or section, no Blend'n+ in app, components, public or the built home page");
