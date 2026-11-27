// seo/18 (SCRUM-1268): the pitch gate fails closed on production, and a filled
// honeypot sends nothing. Run: npm run check:gates
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pitchAccess } from "../lib/pitch-gate.ts";
import { isHoneypotFilled } from "../lib/honeypot.ts";

// Production with no password is locked: the ask and use of funds stay private.
assert.equal(pitchAccess("production", undefined), "locked");
assert.equal(pitchAccess("production", ""), "locked");
assert.equal(pitchAccess("production", "word"), "gated");
// Previews and local keep today's behaviour: gated with a password, open without.
assert.equal(pitchAccess("preview", "word"), "gated");
assert.equal(pitchAccess("preview", undefined), "open");
assert.equal(pitchAccess("development", ""), "open");
assert.equal(pitchAccess(undefined, undefined), "open");
assert.equal(pitchAccess(undefined, "word"), "gated");

// The form always sends contact_ref; a person leaves it empty.
assert.equal(isHoneypotFilled({ name: "Asha", contact_ref: "" }), false);
assert.equal(isHoneypotFilled({ name: "Asha", contact_ref: "   " }), false);
assert.equal(isHoneypotFilled({ name: "Asha" }), false);
assert.equal(isHoneypotFilled({ name: "Asha", contact_ref: null }), false);
assert.equal(isHoneypotFilled({ name: "Asha", contact_ref: "http://spam.example" }), true);
assert.equal(isHoneypotFilled({ name: "Asha", contact_ref: 1 }), true);
assert.equal(isHoneypotFilled(null), false);

// Both pitch callers decide through the gate, and the contact route reads the honeypot.
const page = readFileSync("app/pitch/page.tsx", "utf8");
assert.match(page, /const access = pitchAccessNow\(\)/);
assert.doesNotMatch(page, /process\.env\.PITCH_PASSWORD/, "the page reads PITCH_PASSWORD around the gate");
assert.match(readFileSync("app/api/pitch-unlock/route.ts", "utf8"), /const ok = pitchAccessNow\(\) === "gated" &&/);
assert.match(readFileSync("app/api/contact/route.ts", "utf8"), /isHoneypotFilled\(body\)/);
assert.match(readFileSync("components/site/forms.tsx", "utf8"), /contact_ref: data\.get\("contact_ref"\)/);

console.log("ok: production without PITCH_PASSWORD is locked, preview and local unchanged; a filled contact_ref is a bot");
