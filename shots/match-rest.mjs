// The match step's three screens: the roster's gap and rows, how much of the room shows behind "You both waved", and whose face stands beside the name.
// Usage: node shots/match-rest.mjs <name> <broken|settled>   (what is expected: the page before the change must show the faults)
import { appendFile, cp, mkdir, writeFile } from "node:fs/promises";
import { build, context } from "esbuild";
import { chromium } from "playwright";
import sharp from "sharp";

const [name, expected] = process.argv.slice(2);
const OUT = "out-screens";
const SITE = `.match-rest-${name}`;
const PLAYED_MS = 3500; // the longest part plays for 1.6 s
const GAP = 24; // the app's: 12 under the heading and 12 under the list's header
const INK = [13, 12, 12];
const WAVED_AT = 0.52;
const DENSER = expected === "settled" ? [0.97, 0.98] : [];

await mkdir(OUT, { recursive: true });
await cp("public/live-phone", `${SITE}/live-phone`, { recursive: true });
await build({ entryPoints: { app: "shots/match-rest.tsx" }, outdir: SITE, bundle: true, format: "esm", splitting: true, jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, external: ["/live-phone/*"], logLevel: "error" });
// The five utility classes the live view stands on; the site's own build makes them.
await writeFile(`${SITE}/index.html`, `<!doctype html><meta charset="utf-8"><title>The match step at rest</title><link rel="stylesheet" href="/app.css">
<style>body{background:#141313}#root{display:flex}.lp-screen{border-radius:0!important}.absolute{position:absolute}.inset-0{inset:0}.left-0{left:0}.top-0{top:0}.origin-top-left{transform-origin:0 0}</style>
<div id="root"></div><script type="module" src="/app.js"></script>`);
const server = await context({}).then((c) => c.serve({ servedir: SITE, host: "127.0.0.1", port: 0 }));
const browser = await chromium.launch({ args: ["--font-render-hinting=none"] });

const lines = [];
const faults = [];
const say = (where, found, otherwise) => {
  if (found) faults.push(where);
  lines.push(`${where}: ${found || otherwise}`);
};

const roster = (page, phone) => page.evaluate((id) => {
  const root = document.querySelector(`[data-phone="${id}"]`);
  const { top, bottom, width } = root.getBoundingClientRect();
  const scale = width / 402;
  const cards = [...root.querySelectorAll(".lp-face")].map((el) => el.getBoundingClientRect());
  const title = root.querySelector(".lp-roomgrid-title").getBoundingClientRect();
  return {
    cards: cards.length,
    gap: Math.round(((cards[0].top - title.bottom) / scale) * 10) / 10,
    foot: Math.round(((Math.max(...cards.map((r) => r.bottom)) - top) / scale) * 10) / 10,
    past: cards.filter((r) => r.bottom > bottom).length,
    cut: [...root.querySelectorAll(".lp-face .lp-ellipsis")].filter((el) => el.scrollWidth > el.clientWidth).map((el) => el.textContent),
    names: [...root.querySelectorAll(".lp-face")].map((el) => [...el.querySelectorAll(".lp-ellipsis")].map((t) => `${t.textContent} (${t.scrollWidth} of ${el.clientWidth - 16})`).join(", ")),
  };
}, phone);

const chat = (page, phone) => page.evaluate((id) => {
  const root = document.querySelector(`[data-phone="${id}"]`);
  const [creature, initial] = [...root.querySelectorAll(".lp-swap > span")].map((el) => Number(getComputedStyle(el).opacity));
  const who = root.querySelector(".lp-dm-who > span").textContent;
  return { who, face: creature > initial ? "the creature" : "the initial", right: (who === "Velvet Heron") === (creature > initial) };
}, phone);

const light = (rgb) => rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
/** The roster's picture bare and under the layer (its faces and words out of the way): how much ink lies over it, and the strongest contrast left. */
async function layer(page, alpha) {
  const phone = page.locator('[data-phone="by-hand"]');
  const over = alpha ? `[data-phone="by-hand"] .lp-moment{background:rgba(${INK},${alpha})!important}` : "";
  const shot = async (css) => {
    const style = await page.addStyleTag({ content: css });
    const png = await phone.screenshot();
    await style.evaluate((el) => el.remove());
    return { png, ...(await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true })) };
  };
  const bare = await shot(".lp-moment > *{visibility:hidden!important}.lp-moment{background:transparent!important}");
  const under = await shot(`${over}.lp-moment > *{visibility:hidden!important}`);
  const whole = await shot(over || "x{}");
  let shown = 0, counted = 0;
  for (let i = 0; i < bare.data.length; i++) {
    const ink = INK[i % 3];
    if (bare.data[i] < 160) continue;
    shown += (under.data[i] - ink) / (bare.data[i] - ink);
    counted++;
  }
  const places = await page.evaluate(() => {
    const root = document.querySelector('[data-phone="by-hand"]');
    const of = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().toJSON(); };
    const words = [...root.querySelectorAll(".lp-moment-text > *")].map((el) => ({ text: el.textContent, box: of(el) }));
    return [...root.querySelectorAll(".lp-face .lp-ellipsis")].map((el) => {
      const box = of(el);
      return { text: el.textContent, box, behind: words.filter(({ box: w }) => w.x < box.right && w.right > box.x && w.y < box.bottom && w.bottom > box.y).map(({ text }) => text) };
    });
  });
  const ratio = ({ box }, { data, info }) => {
    let [least, most] = [1, 0];
    for (let y = Math.ceil(box.y * 3); y < Math.min(Math.floor(box.bottom * 3), info.height); y++)
      for (let x = Math.ceil(box.x * 3); x < Math.floor(box.right * 3); x++) {
        const at = (y * info.width + x) * info.channels;
        const l = light([data[at], data[at + 1], data[at + 2]]);
        least = Math.min(least, l);
        most = Math.max(most, l);
      }
    return (most + 0.05) / (least + 0.05);
  };
  const ranked = places.map((p) => ({ ...p, left: ratio(p, under) })).sort((a, b) => b.left - a.left);
  await sharp(whole.png).resize(640).png().toFile(`${OUT}/${name}-waved-${alpha ?? "as-is"}.png`);
  return { ink: 100 * (1 - shown / counted), most: ranked[0], behind: ranked.filter(({ behind }) => behind.length) };
}

for (const reducedMotion of ["no-preference", "reduce"]) {
  const page = await browser.newPage({ viewport: { width: 402 * 4 + 280 * 2, height: 874 }, deviceScaleFactor: 3, reducedMotion });
  page.on("pageerror", (e) => { throw e; });
  await page.goto(`http://127.0.0.1:${server.port}/`, { waitUntil: "networkidle" });
  const faces = await page.evaluate(async () => { await Promise.all([...document.fonts].map((f) => f.load().catch(() => {}))); await document.fonts.ready; return [...document.fonts].map((f) => f.status); });
  if (!faces.length || faces.some((s) => s !== "loaded")) throw new Error(`Fonts: ${faces.join(", ") || "none"}`);
  await page.waitForTimeout(PLAYED_MS);
  for (const width of [402, 280]) {
    const at = await roster(page, `roster-${width}`);
    say(`roster, ${width} px, motion ${reducedMotion}`, [Math.abs(at.gap - GAP) > 0.5 && `gap ${at.gap}, the app's is ${GAP}`, at.past && `${at.past} cards past the foot`].filter(Boolean).join("; "), `gap ${at.gap}, ${at.cards} cards, the last ends at ${at.foot} of 874`);
    lines.push(`  too long for its row: ${at.cut.join(", ") || "nothing"}`);
    if (width === 402 && reducedMotion !== "reduce") lines.push(...at.names.map((n) => `  ${n}`));
  }
  for (const phone of ["chat-402", "chat-280", "chat-held-402"]) {
    const at = await chat(page, phone);
    say(`${phone}, motion ${reducedMotion}`, !at.right && `"${at.who}" beside ${at.face}`, `"${at.who}" beside ${at.face}`);
  }
  for (const phone of ["roster-402", "roster-280", "chat-402", "chat-280", "chat-held-402"]) await page.locator(`[data-phone="${phone}"]`).screenshot({ path: `${OUT}/${name}-live-${phone}-${reducedMotion}.png` });
  if (reducedMotion === "reduce") continue;
  await page.evaluate((p) => window.matchAt(p), WAVED_AT);
  for (const alpha of [undefined, ...DENSER]) {
    const { ink, most, behind } = await layer(page, alpha);
    const where = `waved, layer ${alpha ?? "as the code has it"}`;
    say(where, ink < 94 && `${ink.toFixed(1)} % ink, the app's is 94.5`, `${ink.toFixed(1)} % ink over the room`);
    lines.push(`  strongest word left: "${most.text}" at ${most.left.toFixed(2)}:1`, `  behind the title, the line or the button: ${behind.map((b) => `"${b.text}" ${b.left.toFixed(2)}:1 behind "${b.behind.join('", "')}"`).join("; ") || "no word"}`);
  }
}
await browser.close();
const right = expected === "broken" ? faults.length > 0 : faults.length === 0;
lines.unshift(`${right ? "ok" : "FAIL"}: ${name} is ${faults.length ? "broken" : "settled"}, expected ${expected}`);
await appendFile(`${OUT}/match-rest.txt`, `${lines.join("\n")}\n\n`);
console.log(lines.join("\n"));
if (!right) console.log(`::warning title=match::${lines[0]}`);
process.exit(0);
