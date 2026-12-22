// Draws the phone screens the home page shows as pictures, from the site's own live
// phone, so the page itself asks no other host for the app's fonts or its map.
// Run through the [screens] job, by hand, when a screen changes.
import { cp, mkdir, stat, writeFile } from "node:fs/promises";
import { build, context } from "esbuild";
import { chromium } from "playwright";
import sharp from "sharp";

const WIDTHS = [320, 640, 960]; // a phone is 320 px wide at most: 1x, 2x, 3x
const FALLBACK = 640;
const OUT = "out-screens";
const SITE = ".screen-stills";
const SETTLE_MS = 1500;

await mkdir(OUT, { recursive: true });
await cp("public/live-phone", `${SITE}/live-phone`, { recursive: true });
await build({
  entryPoints: { app: "shots/screen-stills.tsx" },
  outdir: SITE,
  bundle: true,
  format: "esm",
  splitting: true,
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  external: ["/live-phone/*"],
});
await writeFile(
  `${SITE}/index.html`,
  `<!doctype html><meta charset="utf-8"><title>Phone stills</title><link rel="stylesheet" href="/app.css">
<style>body{margin:0;background:#141313}#root{display:flex}.lp-screen{border-radius:0!important}</style>
<div id="root"></div><script type="module" src="/app.js"></script>`,
);
const server = await context({}).then((c) => c.serve({ servedir: SITE, host: "127.0.0.1", port: 8125 }));

const browser = await chromium.launch({ args: ["--font-render-hinting=none"] });
const page = await browser.newPage({ viewport: { width: 402 * 6, height: 874 }, deviceScaleFactor: 3 });
const hosts = new Set();
const problems = [];
const report = [];
page.on("request", (r) => hosts.add(new URL(r.url()).host));
page.on("requestfailed", (r) => problems.push(`${r.failure()?.errorText} ${r.url()}`));
page.on("pageerror", (e) => problems.push(String(e)));
await page.goto(`http://127.0.0.1:${server.port}/`, { waitUntil: "networkidle" });
const faces = await page.evaluate(async () => {
  await Promise.all([...document.fonts].map((face) => face.load().catch(() => {})));
  await document.fonts.ready;
  return [...document.fonts].map((face) => `${face.family} ${face.weight} ${face.status}`);
});
if (!faces.length || faces.some((face) => !face.endsWith("loaded"))) throw new Error(`Fonts: ${faces.join(", ") || "none"}\n${problems.join("\n")}`);
await page.waitForTimeout(SETTLE_MS);

report.push(`drawn ${new Date().toISOString()}; hosts: ${[...hosts].join(", ")}`);
if ([...hosts].some((host) => host.includes("openfreemap"))) throw new Error("A tile was asked for");
const sheet = [];
for (const phone of await page.locator("[data-screen]").all()) {
  const name = await phone.getAttribute("data-screen");
  const png = await phone.screenshot();
  const { width } = await sharp(png).metadata();
  if (width !== 402 * 3) throw new Error(`${name} is ${width} px wide`);
  for (const w of WIDTHS) await sharp(png).resize(w).avif({ quality: 50, effort: 7 }).toFile(`${OUT}/${name}-${w}.avif`);
  await sharp(png).resize(FALLBACK).webp({ quality: 75, effort: 6 }).toFile(`${OUT}/${name}-${FALLBACK}.webp`);
  for (const file of [...WIDTHS.map((w) => `${name}-${w}.avif`), `${name}-${FALLBACK}.webp`]) report.push(`${(await stat(`${OUT}/${file}`)).size}\t${file}`);
  sheet.push(await sharp(`${OUT}/${name}-640.avif`).png().toBuffer());
}
const { height } = await sharp(sheet[0]).metadata();
report.push(`height at 640: ${height}`);
await sharp({ create: { width: 640 * sheet.length, height, channels: 3, background: "#000" } })
  .composite(sheet.map((input, i) => ({ input, left: 640 * i, top: 0 })))
  .png()
  .toFile(`${OUT}/sheet.png`);

// The words on the event's cover: each against the lightest pixel behind it. Then the
// same screen with each alternate cover, fetched here so no copy of one is in the repo.
const COVERED = ".lp-eventcard-chips > *, .lp-eventcard-text > *, .lp-feature-card .lp-tag";
const wordsOnCover = async (cover) => {
  const found = await page.evaluate((words) => [...document.querySelectorAll(words)].flatMap((el) => {
    const card = el.closest(".lp-eventcard, .lp-feature-card");
    if (!getComputedStyle(card).backgroundImage.includes("terrace-sessions")) return [];
    const range = document.createRange(); // the words themselves, not the pill or the row they stand in
    range.selectNodeContents([...el.childNodes].findLast((node) => node.nodeType === Node.TEXT_NODE));
    return { screen: el.closest("[data-screen]").dataset.screen, words: el.textContent.trim(), colour: getComputedStyle(el).color, box: range.getBoundingClientRect().toJSON() };
  }), COVERED);
  if (!found.some(({ words }) => words.startsWith("Terrace Sessions"))) throw new Error("The event's title is not on its cover");
  const style = await page.addStyleTag({ content: `:is(${COVERED}) { color: transparent !important } :is(${COVERED}) * { opacity: 0 !important }` });
  const picture = sharp(await page.screenshot());
  await style.evaluate((el) => el.remove());
  const light = (rgb) => rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  for (const { screen, words, colour, box } of found) {
    const at = { left: Math.ceil(box.x * 3) + 3, top: Math.ceil(box.y * 3) + 3, width: Math.floor(box.width * 3) - 6, height: Math.floor(box.height * 3) - 6 };
    if (at.top + at.height > 874 * 3) { report.push(`${cover}, ${screen}: "${words}" is below the screen`); continue; }
    const { data, info } = await picture.clone().extract(at).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let most = 0;
    for (let i = 0; i < data.length; i += info.channels) most = Math.max(most, light([data[i], data[i + 1], data[i + 2]]));
    const ratio = (light(colour.match(/[\d.]+/g).slice(0, 3).map(Number)) + 0.05) / (most + 0.05);
    report.push(`${ratio >= 4.5 ? "ok" : "FAIL"}: ${cover}, ${screen}: "${words}" ${ratio.toFixed(1)}:1 on the lightest pixel behind it`);
  }
};
// The pick's lower half was darkened in the file; the alternates get the same here.
const DUSK = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="742"><linearGradient id="g" x2="0" y2="1"><stop offset=".5" stop-opacity="0"/><stop offset="1" stop-opacity=".5"/></linearGradient><rect width="960" height="742" fill="url(#g)"/></svg>');
const ALTERNATES = {
  a: ["https://images.unsplash.com/photo-1629907451365-6731862a0d32?w=2000&q=85&fm=jpg", { left: 0, top: 190, width: 2000, height: 1545 }],
  b: ["https://images.unsplash.com/photo-1694726361295-6a188bc577b3?w=2000&q=85&fm=jpg", { left: 0, top: 0, width: 1941, height: 1500 }],
};
const checkIn = page.locator('[data-screen="check-in"]');
await wordsOnCover("the pick");
await checkIn.screenshot({ path: `${OUT}/cover-pick.png` });
for (const [name, [address, cut]] of Object.entries(ALTERNATES)) {
  const got = await fetch(address);
  if (!got.ok) throw new Error(`Alternate ${name}: ${got.status}`);
  const body = await sharp(Buffer.from(await got.arrayBuffer())).extract(cut).resize(960, 742).composite([{ input: DUSK }]).webp({ quality: 72, effort: 6 }).toBuffer();
  await page.route("**/terrace-sessions.webp", (route) => route.fulfill({ body, contentType: "image/webp" }));
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(SETTLE_MS);
  report.push(`alternate ${name}: ${body.length} bytes as served`);
  await wordsOnCover(`alternate ${name}`);
  await checkIn.screenshot({ path: `${OUT}/cover-alternate-${name}.png` });
  await page.unroute("**/terrace-sessions.webp");
}
report.push(...problems.map((p) => `problem: ${p}`));
await writeFile(`${OUT}/report.txt`, report.join("\n"));
console.log(report.join("\n"));
await browser.close();
process.exit(report.some((line) => /^(FAIL|problem)/.test(line)) ? 1 : 0);
