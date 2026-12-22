// Draws the home page's map still from the site's own map code, once.
// One page load, so the tiles are asked for once; the same view is then drawn at
// three pixel ratios. Run only through the [map] job, by hand, when the scene
// changes: OpenFreeMap allows a person's use of its map, not a collection of it.
import { cp, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { build, context } from "esbuild";
import { chromium } from "playwright";
import sharp from "sharp";

const VIEW = { width: 480, height: 874 }; // the app's screen height keeps the app's perspective
const CROP = { x: 0, y: 155, width: 480, height: 480 }; // the square the hero shows
const RATIOS = [2, 4, 6]; // 960, 1920 and 2880 px wide
const QUALITIES = [40, 50, 60];
const OUT = "out-map";
const SITE = ".map-still";

// The live map fills a phone screen at 2x at most. The still is wider and sharper.
const PATCHES = [
  ["const SCREEN = { width: 402, height: 874 }", "const SCREEN = { width: 480, height: 874 }"],
  ["interactive: false,", "interactive: false, maxCanvasSize: [8192, 8192],"],
  ["const m: MapLibre = made", "const m: MapLibre = ((window as any).__map = made)"],
];
const still = {
  name: "still",
  setup(b) {
    b.onLoad({ filter: /LiveMap\.tsx$/ }, async ({ path }) => {
      let contents = await readFile(path, "utf8");
      for (const [from, to] of PATCHES) {
        if (contents.split(from).length !== 2) throw new Error(`LiveMap.tsx no longer has one "${from}"`);
        contents = contents.replace(from, to);
      }
      return { contents, loader: "tsx" };
    });
  },
};

await mkdir(`${SITE}/live-phone`, { recursive: true });
await mkdir(OUT, { recursive: true });
await cp("node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs", `${SITE}/live-phone/maplibre-gl-worker.mjs`);
await build({
  entryPoints: { app: "shots/map-still.tsx" },
  outdir: SITE,
  bundle: true,
  format: "esm",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  external: ["/live-phone/*"],
  plugins: [still],
});
await writeFile(
  `${SITE}/index.html`,
  `<!doctype html><meta charset="utf-8"><title>Map still</title>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@500&display=block">
<link rel="stylesheet" href="/app.css">
<style>html,body{margin:0;background:#14131c}#root{position:relative;width:${VIEW.width}px;height:${VIEW.height}px;overflow:hidden;line-height:normal}</style>
<div class="lp-root"><div id="root" class="lp-map-wrap"></div></div>
<script type="module" src="/app.js"></script>`,
);
const server = await context({}).then((c) => c.serve({ servedir: SITE, host: "127.0.0.1", port: 8124 }));

const browser = await chromium.launch({
  args: ["--font-render-hinting=none", "--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
const agent = `Mozilla/5.0 (X11; Linux x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${browser.version()} Safari/537.36 www.matrixsociallabs.com map still`;
const page = await browser.newPage({ viewport: VIEW, userAgent: agent });
const asked = [];
const problems = [];
page.on("request", (r) => r.url().includes("tiles.openfreemap.org") && asked.push(r.url()));
page.on("requestfailed", (r) => problems.push(`${r.failure()?.errorText} ${r.url()}`));
page.on("console", (m) => ["warning", "error"].includes(m.type()) && problems.push(m.text()));
page.on("pageerror", (e) => problems.push(String(e)));

await page.goto(`http://127.0.0.1:${server.port}/`);
await page.waitForFunction(() => document.documentElement.dataset.map, null, { timeout: 120_000 }).catch(() => {});
const state = await page.evaluate(() => document.documentElement.dataset.map ?? "still loading");
if (state !== "ready") throw new Error(`The map is ${state}.\n${problems.join("\n")}`);
const askedAtOnce = asked.length;

const cdp = await page.context().newCDPSession(page);
const sizes = [];
for (const ratio of RATIOS) {
  await cdp.send("Emulation.setDeviceMetricsOverride", { ...VIEW, deviceScaleFactor: ratio, mobile: false });
  const canvas = await page.evaluate(async (r) => {
    const map = window.__map;
    const idle = new Promise((done) => map.once("idle", done));
    map.setPixelRatio(r);
    map.triggerRepaint();
    await idle;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    return { width: map.getCanvas().width, chips: [...document.querySelectorAll(".lp-chip")].filter((c) => c.style.visibility === "visible").map((c) => c.innerText.replace(/\n/g, ", ")) };
  }, ratio);
  if (canvas.width !== VIEW.width * ratio) throw new Error(`Drawn ${canvas.width} px wide, not ${VIEW.width * ratio}`);
  const { data } = await cdp.send("Page.captureScreenshot", { format: "png", clip: { ...CROP, scale: 1 } });
  const width = CROP.width * ratio;
  const png = Buffer.from(data, "base64");
  const drawn = await sharp(png).metadata();
  if (drawn.width !== width || drawn.height !== width) throw new Error(`A picture of ${drawn.width} x ${drawn.height}, not ${width}`);
  await writeFile(`${OUT}/map-${width}.png`, png);
  const write = async (name, image) => {
    await image.toFile(`${OUT}/${name}`);
    sizes.push([name, (await stat(`${OUT}/${name}`)).size]);
  };
  for (const quality of QUALITIES) await write(`map-${width}-q${quality}.avif`, sharp(png).avif({ quality, effort: 7 }));
  if (ratio === RATIOS[0]) for (const quality of [70, 80]) await write(`map-${width}-q${quality}.webp`, sharp(png).webp({ quality, effort: 6 }));
  console.log(`${width} px; chips: ${canvas.chips.join(" | ")}`);
}

// The same detail out of every file at 1920 px, side by side, to choose a quality by eye.
const DETAIL = { left: 520, top: 560, width: 760, height: 520 };
const master = sharp(`${OUT}/map-1920.png`).extract(DETAIL).png().toBuffer();
const tiles = await Promise.all([master, ...QUALITIES.map((q) => sharp(`${OUT}/map-1920-q${q}.avif`).extract(DETAIL).png().toBuffer())]);
await sharp({ create: { width: DETAIL.width * 2, height: DETAIL.height * 2, channels: 3, background: "#000" } })
  .composite(tiles.map((input, i) => ({ input, left: (i % 2) * DETAIL.width, top: Math.floor(i / 2) * DETAIL.height })))
  .png()
  .toFile(`${OUT}/quality-png-${QUALITIES.join("-")}.png`);

const planet = asked.find((url) => /planet\/\d+/.test(url))?.match(/planet\/([^/]+)/)?.[1];
const report = [
  `drawn ${new Date().toISOString()}, data ${planet}, ${askedAtOnce} requests to OpenFreeMap (${asked.length - askedAtOnce} more for the larger sizes)`,
  ...sizes.map(([name, bytes]) => `${bytes}\t${name}`),
  ...problems.map((p) => `problem: ${p}`),
].join("\n");
await writeFile(`${OUT}/report.txt`, report);
console.log(report);
await browser.close();
process.exit(0);
