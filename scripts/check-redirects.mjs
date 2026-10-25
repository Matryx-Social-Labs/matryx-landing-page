// The pitch host sends unknown paths to the company site. None of these may
// leave it (open redirect). Run: npm run check:redirects
import assert from "node:assert/strict";
import { SITE_URL, siteUrlFor } from "../lib/site.ts";

const origin = new URL(SITE_URL).origin;
const hostile = ["//evil.com", "//evil.com/x", "/\\evil.com", "/\\/evil.com", "/%2F%2Fevil.com", "/%5C%5Cevil.com", "///evil.com/x?y=1"];

for (const path of hostile) {
  const dest = siteUrlFor(path, "?q=1");
  assert.equal(dest.origin, origin, `${path} left the site: ${dest.href}`);
}
assert.equal(siteUrlFor("/about", "?a=1").href, `${SITE_URL}/about?a=1`);
assert.equal(siteUrlFor("/", "").href, `${SITE_URL}/`);
console.log(`ok: ${hostile.length} hostile paths stay on ${origin}`);
