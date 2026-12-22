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

const report = [`drawn ${new Date().toISOString()}; hosts: ${[...hosts].join(", ")}`];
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
report.push(...problems.map((p) => `problem: ${p}`));
await writeFile(`${OUT}/report.txt`, report.join("\n"));
console.log(report.join("\n"));
await browser.close();
process.exit(0);
