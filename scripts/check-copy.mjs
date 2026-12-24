// The waitlist is gone, Blend'n+ is not sold (seo/07, SCRUM-1257), and the copy says
// what the product does (seo/97, SCRUM-1355). Reads the source and the build, so run
// it after `npm run build`. Run: npm run check:copy
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// JSX text writes the apostrophe as &apos; (lint) and the build emits &#x27;.
const BANNED = {
  "Blend'n+": /Blend(?:['’]|&apos;|&#x27;|&#39;)n\+/,
  // Messages are checked as they are sent, not held until checked (admin lib/moderation).
  "moderation before delivery": /before (anything is )?deliver|moderation before delivery/i,
  // The mutual step is a wave (client lib/matchOpener.ts, components/ds/MomentMatch.tsx).
  "a like or a yes, not a wave": /liked each other|You both said yes|It(?:['’]|&apos;|&#x27;|&#39;)s mutual|A like returned|mutual like|\blikes? each other/i,
  // A check-in count, not a licence; US spelling, as on organizers.blendn.app.
  "licensed capacity or utilisation": /licensed capacity|utilisation/i,
  // The app is free (DECISIONS gate 5): revenue is analytics and sponsors.
  "revenue from attendees": /Revenue comes from\s+attendees/i,
};

const routes = Object.values(JSON.parse(readFileSync(".next/app-path-routes-manifest.json", "utf8")));
assert.ok(routes.includes("/api/contact"), "no build output: run npm run build first");
assert.ok(!routes.includes("/api/waitlist"), "/api/waitlist is still in the build");

const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => join(d.parentPath, d.name));
const scanned = [...["app", "components", "lib", "public"].flatMap(files), ".next/server/app/index.html"];
const found = scanned.flatMap((f) => {
  const text = readFileSync(f, "utf8");
  return Object.entries(BANNED).filter(([, re]) => re.test(text)).map(([what]) => `${f}: ${what}`);
});
assert.deepEqual(found, [], `banned copy:\n${found.join("\n")}`);

for (const page of [".next/server/app/index.html", "public/llms.txt"]) {
  assert.ok(!/waitlist/i.test(readFileSync(page, "utf8")), `${page} still mentions the waitlist`);
}
assert.match(readFileSync("public/llms.txt", "utf8"), /Messages there and in private are checked automatically\./);
// copy.ts is hand-edited until the full re-sync (SOURCE.json); a sync run must not revert it.
const copy = readFileSync("components/live-phone/app-source/copy.ts", "utf8");
for (const re of [/"mutual":\s*"You both waved"/, /OPENER_TITLE = "You both waved"/, /\$\{name\} both waved\. Say something — they’re on the same screen\./]) assert.match(copy, re);
// seo/16a (SCRUM-1350): one entity graph across the three sites. The company node here is
// the only one anywhere with legalName; Blend'n is iOS (Android is a closed test for invited testers).
const COMPANY = "https://www.matrixsociallabs.com/#organization";
const APP = "https://www.blendn.app/#app";
const nodes = [];
const walk = (v) => {
  if (Array.isArray(v)) v.forEach(walk);
  else if (v && typeof v === "object") {
    nodes.push(v);
    Object.values(v).forEach(walk);
  }
};
const home = readFileSync(".next/server/app/index.html", "utf8");
for (const [, json] of home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) walk(JSON.parse(json));
const ids = [...new Set(nodes.map((n) => n["@id"]).filter(Boolean))].sort();
assert.deepEqual(ids, [APP, COMPANY, "https://www.matrixsociallabs.com/#website"], "JSON-LD @ids");
assert.deepEqual(nodes.filter((n) => "legalName" in n).map((n) => n["@id"]), [COMPANY], "legalName only on the company node");
assert.deepEqual(nodes.filter((n) => "operatingSystem" in n).map((n) => [n["@id"], n.operatingSystem]), [[APP, "iOS"]], "operatingSystem");
assert.deepEqual(nodes.find((n) => n["@id"] === APP && n["@type"])?.offers, { "@type": "Offer", price: "0", priceCurrency: "INR" }, "the app is free");
assert.equal(nodes.filter((n) => n["@type"] === "Organization").length, 1, "one Organization: the company");

// One description of Blend’n (SCRUM-1736), the same on www.blendn.app: the long form where
// it stands alone, the short form inside a longer sentence. Lists every break at once.
const SHORT = "a free app for meeting people at events";
const LONG = `Blend’n is ${SHORT}, starting in Bengaluru.`;
const llms = readFileSync("public/llms.txt", "utf8");
const decode = (text) => text.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const shown = decode(home.replace(/<(script|style)\b[\s\S]*?<\/\1>|<[^>]*>/g, "")).replace(/\s+/g, " ");
const described = {
  "FAQ 2": [LONG, nodes.find((n) => n["@type"] === "Question" && n.name === "What is Blend’n?")?.acceptedAnswer.text],
  "the company’s data": [SHORT, nodes.find((n) => n["@id"] === COMPANY && n["@type"])?.description],
  "the app’s data": [SHORT, nodes.find((n) => n["@id"] === APP && n["@type"])?.description],
  "llms.txt, the summary": [SHORT, llms.match(/^> .*/m)?.[0]],
};
for (const name of ["description", "og:description", "twitter:description"]) {
  described[`the page’s ${name}`] = [SHORT, decode(home.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1] ?? "")];
}
const wrong = Object.entries(described).flatMap(([where, [form, text = ""]]) => [
  ...(text.toLowerCase().includes(form.toLowerCase()) ? [] : [`${where} does not say "${form}"`]),
  ...(text.includes("the people at the event you’re at") ? [`${where} describes Blend’n in other words`] : []),
]);
for (const other of new Set((home + llms).match(/\ban app (?:for|to) [^.,"\\<]*|\bfree (?:mobile )?app (?:for|to) (?!meeting people at events)[^.,"\\<]*/gi))) wrong.push(`another wording: "${other}"`);
// Answers that stand without their question name who they are about.
const sentences = [LONG, "To run events on Blend’n, apply at dashboard.blendn.app/apply;", "Running an event on Blend’n is free.", "Write to Matrix Social Labs at contact@matrixsociallabs.com."];
for (const said of sentences) if (!shown.includes(said)) wrong.push(`the home page does not show "${said}"`);
for (const link of ["www.matrixsociallabs.com/", "www.blendn.app/", "organizers.blendn.app/", "dashboard.blendn.app/", "www.blendn.app/help"]) {
  if (!llms.includes(`](https://${link}): `)) wrong.push(`llms.txt does not say what https://${link} holds`);
}
assert.deepEqual(wrong, [], `one description, whole answers:\n${wrong.join("\n")}`);
// The words name "you" as the phone beside them does, not somebody else in its room.
const you = readFileSync("components/live-phone/MatchScreen.tsx", "utf8").match(/const YOU = \{ pseudonym: '([^']+)'/)?.[1];
assert.ok(you, "MatchScreen.tsx no longer names the phone's own guest");
const design = readFileSync(".next/server/app/design.html", "utf8");
const KNOWN_AS = /The room knows you as <strong[^>]*>([^<]*)</;
const named = [home.match(KNOWN_AS)?.[1], design.match(KNOWN_AS)?.[1], design.match(/>Name<\/label><input\b[^>]*\bvalue="([^"]*)"/)?.[1]];
assert.deepEqual(named, [you, you, you], "the nickname on the home page, on /design, and in the sample field on /design");
console.log("ok: no waitlist, Blend'n+, before-delivery, like or licensed-capacity copy in app, components, lib, public or the built home page; the home JSON-LD uses the agreed @ids, one legalName, iOS, price 0; the nickname in the words is the phone's own");
