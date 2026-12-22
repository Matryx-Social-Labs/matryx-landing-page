// The live phone draws the app's approved faces, and none of the older outlined set is left.
// Expected values: the app's __tests__/dsCreatures.test.tsx at blendn@f333c0ab, and in
// approved-faces.json the approved SVG files' own bodies for three names on the phone.
// Run: npm run check:phone
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { registerHooks } from "node:module";

const PHONE = "components/live-phone";
const APPROVED_SET = "9d4f2d9cc990fc38a1a6d1aa1d73940ab58e60ddfcde68b0d1d922b776ed127f";
const VIOLET = 5;
const COVER = "public/live-phone/terrace-sessions.webp";
const COVER_LIMIT = 60 * 1024;
const problems = [];
const check = (ok, message) => ok || problems.push(message);
const read = (path) => (existsSync(path) ? readFileSync(path, "utf8") : "");

// The synced files import each other the bundler's way, without an extension.
registerHooks({ resolve: (name, context, next) => next(/^\.\/\w+$/.test(name) ? `${name}.ts` : name, context) });
const faces = await import(`../${PHONE}/app-source/creatures.ts`);

const markup = (name) => {
  const look = faces.creatureFor(name);
  return faces.faceMarkup?.(look.species, look.mood, look.hue);
};
for (const [name, approved] of Object.entries(JSON.parse(read("scripts/approved-faces.json")))) check(markup(name) === approved, `${name}: not the face the app draws for that name`);

function approvedSet() {
  const { CREATURE_SPECIES, CREATURE_MOODS, CREATURE_HUES, faceMarkup } = faces;
  if (!faceMarkup) return "no faceMarkup";
  const moods = CREATURE_SPECIES.flatMap((species) => CREATURE_MOODS.map((mood) => [`moods/${species}-${mood}.svg`, faceMarkup(species, mood, VIOLET)]));
  const hues = CREATURE_SPECIES.flatMap((species) => CREATURE_HUES.map(({ name }, hue) => [`hues/${species}-${name}.svg`, faceMarkup(species, "curious", hue)]));
  const sorted = (files) => files.toSorted(([a], [b]) => (a < b ? -1 : 1));
  const hash = createHash("sha256");
  for (const [path, body] of [...sorted(moods), ...sorted(hues)]) hash.update(`${path}\n${body}\n`);
  return hash.digest("hex");
}
check(approvedSet() === APPROVED_SET, "the faces are not the app's 650 approved ones");

const sources = readdirSync(PHONE, { recursive: true, withFileTypes: true }).filter((file) => /\.tsx?$/.test(file.name)).map((file) => `${file.parentPath}/${file.name}`);
for (const path of sources) {
  const old = read(path).match(/CREATURE_GLYPHS|CREATURE_MASS_DX|SECOND_HALF|pseudonymAvatar/);
  check(!old, `${path}: the older outlined faces are still here (${old?.[0]})`);
}
check(/dangerouslySetInnerHTML=\{\{ __html: body \}\}/.test(read(`${PHONE}/parts.tsx`)) && /faceMarkup\(/.test(read(`${PHONE}/parts.tsx`)), `${PHONE}/parts.tsx: does not draw the app's markup as it is`);

check(existsSync(COVER) && statSync(COVER).size <= COVER_LIMIT, `${COVER}: missing, or over ${COVER_LIMIT / 1024} KB`);
check(read(`${PHONE}/demoData.ts`).includes(`'${COVER.replace("public", "")}'`) && read(`${PHONE}/parts.tsx`).includes("url(${cover})"), `${PHONE}: the event's cover is not drawn`);
const credits = read("public/live-phone/CREDITS.md");
for (const line of [/^- Source: https:\/\/\S/m, /^- Author: \S/m, /^- Licence: \S/m, /^- Read on: \d{4}-\d\d-\d\d$/m]) check(line.test(credits), `public/live-phone/CREDITS.md: the cover's record has no ${line.source.match(/[A-Z][a-z ]+/)[0]}`);

if (problems.length) {
  console.error(`${problems.length} break${problems.length > 1 ? "s" : ""} on the live phone:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log("ok: the phone draws the app's 650 approved faces and no older one; its cover is ours to use, credited and light");
