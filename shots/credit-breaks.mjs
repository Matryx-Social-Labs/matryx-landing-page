// Breaks a copy of the build one way at a time, and the design check must say so by name.
// Run in the copy, after a build: node ../shots/credit-breaks.mjs
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const PAGES = [".next/server/app/index.html", ".next/server/app/design.html"];
const LINE = /<p>Map:[\s\S]*?contributors<\/p>/;
const TOKENS = "app/globals.css";
const run = () => {
  const { status, stdout, stderr } = spawnSync("node", ["scripts/check-design.mjs"], { encoding: "utf8" });
  return { status, said: stdout + stderr };
};
const inCredit = (change) => (html) => html.replace(/<footer\b[\s\S]*?<\/footer>/, (footer) => footer.replace(LINE, change));
const unlink = (name) => inCredit((line) => line.replace(new RegExp(`<a\\b[^>]*>${name}</a>`), name));

const breaks = [];
for (const page of PAGES) {
  breaks.push(
    [page, "the credit taken out of the footer", inCredit(""), "0 times, not once"],
    [page, "the word Map taken out", inCredit((line) => line.replace("Map:", "")), "0 times, not once"],
    ...["OpenFreeMap", "OpenMapTiles", "OpenStreetMap"].map((name) => [page, `${name} no longer a link`, unlink(name), `${name} is not a link`]),
    ...["hidden", "max-sm:hidden", "sr-only", "opacity-0"].map((name) => [page, `the credit made ${name}`, inCredit((line) => line.replace("<p>", `<p class="${name}">`)), "can be hidden"]),
    [page, "one name put in a hidden wrapper", inCredit((line) => line.replace(/<a\b[^>]*>OpenMapTiles<\/a>/, '<span class="hidden">$&</span>')), "can be hidden"],
    [page, "the credit set in a colour for paper", inCredit((line) => line.replace("<p>", '<p class="text-ink">')), "not a colour for night"],
    [page, "the credit put back in the hero", (html) => html.replace(/(<section\b[^>]*data-map[^>]*>)/, `$1${html.match(LINE)[0]}`), "the hero carries the map's credit"],
    [page, "the sentence on invented events taken out", (html) => html.replaceAll("The events on the map are invented.", ""), "that its events are invented"],
  );
}
breaks.push([TOKENS, "the footer's small text at 10 px", (css) => css.replace(/(--text-legal:\s*)[\d.]+rem/, "$10.625rem"), "under 11 px"]);
breaks.push([TOKENS, "the footer's quiet colour made dark", (css) => css.replace(/(--color-night-text-2:\s*)#[0-9a-f]+/i, "$1#444444"), "night-text-2 on night is"]);
breaks.push([TOKENS, "quiet text on night given the colour for paper", (css) => css.replace("--quiet: var(--color-night-text-2)", "--quiet: var(--color-ink-2)"), "quiet text on night is not"]);

const clean = run();
let wrong = clean.status === 0 ? 0 : 1;
console.log(`${clean.status === 0 ? "ok  " : "FAIL"} the build as it is: ${clean.said.trim()}`);
for (const [file, what, change, expected] of breaks) {
  const before = readFileSync(file, "utf8");
  const after = change(before);
  writeFileSync(file, after);
  const { status, said } = run();
  writeFileSync(file, before);
  const line = said.split("\n").find((text) => text.includes(expected));
  const ok = after !== before && status !== 0 && line;
  if (!ok) wrong += 1;
  console.log(`${ok ? "ok  " : "FAIL"} ${file.split("/").pop()}, ${what}: ${after === before ? "nothing changed" : (line ?? `not named: ${said.slice(0, 200)}`).trim()}`);
}
console.log(`${breaks.length} breaks, ${wrong} wrong`);
if (wrong) console.log(`::warning title=credit::${wrong} of the breaks were not named`);
