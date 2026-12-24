// Shoots every URL in shots/urls.txt and every boards/*.html at three widths: the
// full page, and one PNG per top-level section. Run by landing-shots.yml.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const WIDTHS = [
  { width: 390, height: 844, dpr: 2 },
  { width: 768, height: 1024, dpr: 1 },
  { width: 1440, height: 900, dpr: 1 },
];
const BOARDS = "http://127.0.0.1:8123/";
const NOT_FOUND = "/no-such-page"; // the one path that should answer 404
const WORKERS = Number(process.env.WORKERS) || 6;
const SETTLE_MS = 700;
const MAX_PX = 16000; // Chromium repeats the picture past 16384 px, so taller shots are cut in parts
const HIDE_CURSOR = '[style*="position: fixed"][style*="pointer-events: none"]{display:none!important}'; // the organizers site draws its own
const HIDE_FIXED = "[data-shot-fixed]{display:none!important}"; // or the fixed header covers the top of every section

const safe = (text) => text.replace(/[^\w.-]+/g, "_").slice(0, 80);

// Runs in the page.
async function scrollThrough() {
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.7) {
    scrollTo({ top: y, behavior: "instant" });
    await new Promise((done) => setTimeout(done, 200));
  }
  await document.fonts.ready;
  const images = [...document.images].filter((img) => img.getClientRects().length);
  const decoded = Promise.all(images.map((img) => img.decode().catch(() => {})));
  await Promise.race([decoded, new Promise((done) => setTimeout(done, 10_000))]);
  scrollTo({ top: 0, behavior: "instant" });
  const fonts = [...document.fonts];
  return {
    blankImages: images.filter((img) => !img.naturalWidth).map((img) => img.currentSrc || img.src),
    fontsLoaded: fonts.filter((font) => font.status === "loaded").length,
    fontsFailed: fonts.filter((font) => font.status === "error").map((font) => font.family),
  };
}

// A board must be drawn in its own fonts. Loads every face that a board, or a page framed in it, declares, and lists the ones that fail.
async function missingFonts(page) {
  const perFrame = await Promise.all(
    page.frames().map((frame) =>
      frame.evaluate(async () => {
        await Promise.all([...document.fonts].map((font) => font.load().catch(() => {})));
        return [...document.fonts].filter((font) => font.status !== "loaded").map((font) => font.family);
      }),
    ),
  );
  return [...new Set(perFrame.flat())];
}

// Runs in the page. A section is an outermost section, article, header or footer.
// A page whose <main> holds fewer than two of them is a document: <main> is one section.
function markSections() {
  const parts = "section, article, header, footer";
  const main = document.querySelector("main");
  const outer = [...document.querySelectorAll(parts)].filter((el) => !el.parentElement.closest(parts));
  const isDocument = main && outer.filter((el) => main.contains(el)).length < 2;
  const picked = isDocument ? [main, ...outer.filter((el) => !main.contains(el))] : outer;
  for (const el of picked.length ? picked : [document.body]) el.dataset.shot = "";
  for (const el of document.querySelectorAll("body *")) {
    if (getComputedStyle(el).position === "fixed") el.dataset.shotFixed = "";
  }
  return { x: 0, y: 0, width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight };
}

// Runs in the page.
async function bringIntoView(el, settleMs) {
  el.scrollIntoView({ block: el.offsetHeight > innerHeight ? "start" : "center", behavior: "instant" });
  // A pinned section plays as its wrapper scrolls past: shoot it at the end, with everything drawn.
  if (getComputedStyle(el).position === "sticky") {
    scrollTo({ top: scrollY + el.parentElement.getBoundingClientRect().bottom - innerHeight, behavior: "instant" });
  }
  await new Promise((done) => setTimeout(done, settleMs));
  const box = el.getBoundingClientRect();
  return {
    rect: { x: Math.floor(box.x + scrollX), y: Math.floor(box.y + scrollY), width: Math.ceil(box.width), height: Math.ceil(box.height) },
    isFixed: Boolean(el.closest("[data-shot-fixed]")),
    name: el.id || el.tagName.toLowerCase(),
  };
}

// A shot taller than the screen makes Chromium lay the page out again, which replays its entrances mid-shot.
// So what fits the screen is shot in place, with motion, and the rest (`still`) once motion is off.
async function shoot(page, file, rect, { style, scale, still, dpr = 1 }) {
  const step = Math.floor(MAX_PX / dpr);
  const rows = [];
  const scrolled = still ? 0 : await page.evaluate(() => scrollY);
  for (let top = 0; top < rect.height; top += step) {
    const clip = { ...rect, y: rect.y + top - scrolled, height: Math.min(step, rect.height - top) };
    const path = rect.height > step ? `${file}.part${top / step + 1}.png` : `${file}.png`;
    await page.screenshot({ path: `out/${path}`, fullPage: still, clip, style, scale });
    rows.push([path, `${clip.width}x${clip.height}`]);
  }
  return rows;
}

async function shootPage(browser, url, { width, height, dpr }) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, reducedMotion: "no-preference", serviceWorkers: "block" });
  try {
    // Read only: no form post, beacon or page-view count leaves the runner.
    let blocked = 0;
    await context.route("**/*", (route) => (route.request().method() === "GET" ? route.continue() : (blocked++, route.abort())));
    const page = await context.newPage();
    const status = (await page.goto(url, { timeout: 45_000 })).status();
    if (status >= 400 && !url.endsWith(NOT_FOUND)) throw new Error(`HTTP ${status}`);
    // A sheet is one wide picture: the narrow widths would only repeat it.
    if (width < 1440 && (await page.locator("body[data-sheet]").count())) return [];
    const seen = await page.evaluate(scrollThrough);
    const missing = url.startsWith(BOARDS) ? await missingFonts(page) : [];
    if (missing.length) throw new Error(`fonts not loaded: ${missing.join(", ")}`);
    await page.evaluate(markSections);
    await page.waitForTimeout(SETTLE_MS);

    const { host, pathname } = new URL(url);
    const site = url.startsWith(BOARDS) ? "boards" : host;
    const dir = `${site}/${safe(decodeURIComponent(pathname).replace(/^\/|\/$|\.html$/g, "")) || "home"}`;
    await mkdir(`out/${dir}`, { recursive: true });
    const shots = [];
    const sections = page.locator("[data-shot]");
    const fits = await sections.evaluateAll((all) => all.map((el) => el.offsetHeight <= innerHeight));
    const order = [...fits.keys()].sort((a, b) => fits[b] - fits[a]);
    // The frames inside a board hold their own moments of motion: leave it on for them.
    const stopMotion = () => page.frames().length === 1 && page.emulateMedia({ reducedMotion: "reduce" });
    for (const i of order) {
      if (!fits[i]) await stopMotion();
      const { rect, isFixed, name } = await sections.nth(i).evaluate(bringIntoView, SETTLE_MS);
      if (!rect.width || !rect.height) continue;
      const style = isFixed ? HIDE_CURSOR : HIDE_CURSOR + HIDE_FIXED;
      const file = `${dir}/${width}-${String(i + 1).padStart(2, "0")}-${safe(name)}`;
      shots.push(...(await shoot(page, file, rect, { style, scale: "device", still: !fits[i], dpr })));
    }
    await stopMotion();
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(SETTLE_MS);
    const fullRect = await page.evaluate(markSections);
    shots.push(...(await shoot(page, `${dir}/${width}-full`, fullRect, { style: HIDE_CURSOR, scale: "css", still: true })));
    const notes = [
      `fonts ${seen.fontsLoaded}`,
      `blocked ${blocked}`,
      ...seen.fontsFailed.map((family) => `FONT FAILED ${family}`),
      ...seen.blankImages.map((src) => `BLANK IMAGE ${src.slice(0, 120)}`),
    ].join("; ");
    return shots.map(([file, size]) => [file, url, width, size, status, notes].join("\t"));
  } finally {
    await context.close();
  }
}

const listed = (await readFile(process.argv[2] ?? "shots/urls.txt", "utf8")).split("\n").map((line) => line.trim());
const boards = (await readdir("boards")).filter((name) => name.endsWith(".html")).sort();
const urls = [...listed.filter((line) => line && !line.startsWith("#")), ...boards.map((name) => BOARDS + encodeURIComponent(name))];
if (!urls.length) throw new Error("Nothing to shoot: shots/urls.txt has no URL and boards/ has no .html");

const queue = urls.flatMap((url) => WIDTHS.map((size) => ({ url, size })));
const total = queue.length;
const rows = [];
const failures = [];
const browser = await chromium.launch({
  handleSIGTERM: false,
  args: ["--font-render-hinting=none"], // or Linux snaps letters to whole pixels and the spacing goes uneven
});
await mkdir("out", { recursive: true });
process.on("SIGTERM", () => {
  // Finish the pages in hand, then stop.
  failures.push(`stopped with ${queue.length} page loads left`);
  queue.length = 0;
});

async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    try {
      rows.push(...(await shootPage(browser, job.url, job.size)));
    } catch (error) {
      failures.push([job.url, job.size.width, String(error.message).split("\n")[0]].join("\t"));
    }
  }
}
await Promise.all(Array.from({ length: WORKERS }, worker));
await browser.close();

await writeFile("out/index.tsv", ["file\tpage\twidth\tcss size\thttp\tnotes", ...rows.sort()].join("\n") + "\n");
await writeFile("out/failures.tsv", failures.join("\n"));
console.log(`${total} page loads, ${rows.length} files, ${failures.length} failed`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
