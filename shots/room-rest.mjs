// Is anything in the room cut by its top bar or covered by its notice? At 101 moments of the step, and where the live phone rests.
// Usage: node shots/room-rest.mjs <name> <broken|settled>   (what is expected: the page before the change must show the fault)
import { appendFile, cp, mkdir, writeFile } from "node:fs/promises";
import { build, context } from "esbuild";
import { chromium } from "playwright";

const [name, expected] = process.argv.slice(2);
const OUT = "out-screens";
const SITE = `.room-rest-${name}`;
const PLAYED_MS = 5000; // the step plays for 3.2 s

await mkdir(OUT, { recursive: true });
await cp("public/live-phone", `${SITE}/live-phone`, { recursive: true });
await build({ entryPoints: { app: "shots/room-rest.tsx" }, outdir: SITE, bundle: true, format: "esm", splitting: true, jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, external: ["/live-phone/*"], logLevel: "error" });
// The five utility classes the live view stands on; the site's own build makes them.
await writeFile(`${SITE}/index.html`, `<!doctype html><meta charset="utf-8"><title>Room at rest</title><link rel="stylesheet" href="/app.css">
<style>body{margin:0;background:#141313}#root{display:flex}.lp-screen{border-radius:0!important}.absolute{position:absolute}.inset-0{inset:0}.left-0{left:0}.top-0{top:0}.origin-top-left{transform-origin:0 0}</style>
<div id="root"></div><script type="module" src="/app.js"></script>`);
const server = await context({}).then((c) => c.serve({ servedir: SITE, host: "127.0.0.1", port: 0 }));
const browser = await chromium.launch({ args: ["--font-render-hinting=none"] });

const measure = (page, phone) => page.evaluate((id) => {
  const root = document.querySelector(`[data-phone="${id}"]`);
  const { top, width } = root.getBoundingClientRect();
  const box = (el) => { const r = el.getBoundingClientRect(); return [r.top, r.bottom].map((y) => Math.round(((y - top) / (width / 402)) * 10) / 10); };
  const opacity = (el) => (getComputedStyle(el).visibility === "hidden" ? 0 : Number(getComputedStyle(el).opacity));
  const [bar, notice] = [".lp-room-bar", ".lp-toast"].map((s) => root.querySelector(s));
  const [, barBottom] = box(bar);
  const [noticeTop, noticeBottom] = box(notice);
  const parts = [["the card", root.querySelector(".lp-banner")], ["Today", root.querySelector(".lp-datechip")], ...[...root.querySelectorAll(".lp-item")].map((el, i) => [`message ${i + 1}`, el])]
    .map(([part, el]) => ({ part, seen: opacity(el), at: box(part.startsWith("message") ? el.querySelector(".lp-msg") : el) }))
    .filter(({ seen }) => seen > 0.01);
  return {
    cut: parts.filter(({ at }) => at[0] < barBottom - 0.5 && at[1] > 0).map(({ part }) => part),
    covered: opacity(notice) > 0.01 ? parts.filter(({ at }) => at[0] < noticeBottom && at[1] > noticeTop).map(({ part }) => part) : [],
    where: `bar to ${barBottom}, notice ${opacity(notice) > 0.01 ? `${noticeTop} to ${noticeBottom}` : "not in"}, ${parts.map(({ part, at }) => `${part} ${at.join(" to ")}`).join(", ")}`,
  };
}, phone);

const lines = [];
const faults = [];
const say = (where, { cut, covered }) => {
  const found = [cut.length && `cut by the bar: ${cut.join(", ")}`, covered.length && `under the notice: ${covered.join(", ")}`].filter(Boolean).join("; ");
  if (found) faults.push(where);
  return `${where}: ${found || "nothing cut, nothing covered"}`;
};
for (const reducedMotion of ["no-preference", "reduce"]) {
  const page = await browser.newPage({ viewport: { width: 402 * 2 + 280, height: 874 }, deviceScaleFactor: 2, reducedMotion });
  page.on("pageerror", (e) => { throw e; });
  await page.goto(`http://127.0.0.1:${server.port}/`, { waitUntil: "networkidle" });
  const faces = await page.evaluate(async () => { await Promise.all([...document.fonts].map((f) => f.load().catch(() => {}))); await document.fonts.ready; return [...document.fonts].map((f) => f.status); });
  if (!faces.length || faces.some((s) => s !== "loaded")) throw new Error(`Fonts: ${faces.join(", ") || "none"}`);
  await page.waitForTimeout(PLAYED_MS);
  for (const phone of ["live-402", "live-280"]) {
    const at = await measure(page, phone);
    lines.push(say(`the live phone at rest, ${phone.slice(5)} px wide, motion ${reducedMotion}`, at), `  ${at.where}`);
    await page.locator(`[data-phone="${phone}"]`).screenshot({ path: `${OUT}/${name}-${phone}-${reducedMotion}.png` });
  }
  if (reducedMotion === "reduce") continue;
  let bad = 0;
  for (let i = 0; i <= 100; i++) {
    await page.evaluate((p) => window.roomAt(p), i / 100);
    const at = await measure(page, "by-hand");
    if (at.cut.length || at.covered.length) { bad++; if (bad <= 3 || i === 100) lines.push(say(`moment ${i} of 100`, at)); }
    if ([0, 20, 40, 60, 80].includes(i)) await page.locator('[data-phone="by-hand"]').screenshot({ path: `${OUT}/${name}-moment-${i}.png` });
  }
  lines.push(`${bad} of 101 moments with something cut or covered`);
}
await browser.close();
const right = expected === "broken" ? faults.length > 0 : faults.length === 0;
lines.unshift(`${right ? "ok" : "FAIL"}: ${name} is ${faults.length ? "broken" : "settled"}, expected ${expected}`);
await appendFile(`${OUT}/room-rest.txt`, `${lines.join("\n")}\n\n`);
console.log(lines.join("\n"));
if (!right) console.log(`::warning title=room::${lines[0]}`);
process.exit(0);
