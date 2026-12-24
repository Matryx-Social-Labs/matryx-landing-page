// The nickname on the live site at 390 and 1440: the home page's step beside its phone, /design's same step, and /design's sample field.
// Only reads: every request that is not a GET is stopped, nothing is typed and no link is followed.
import { appendFile, mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const SITE = "https://www.matrixsociallabs.com";
const OUT = "out-live";
const NAME = "Golden Lynx";
const ANALYTICS = "/_vercel/insights/script.js"; // known: answers 404
const SETTLE_MS = 2500; // the wall's windows have come on
const FIND_MS = 10000;
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const lines = [];
const first = (error) => String(error.message).split("\n")[0];
const short = (url) => url.split(/[?#]/)[0].replace(SITE, "");
const listed = (all) => (all.length ? `${all.length}: ${[...new Set(all)].join(" | ")}` : "none");

const readStep = (li, name) => {
  const said = li.querySelector("strong")?.textContent;
  const img = li.querySelector("img");
  const { width, height } = img.getBoundingClientRect();
  return `${said === name ? "SAYS" : "DOES NOT SAY"} ${name}: "${li.querySelector("p").innerText}"; phone ${img.complete && img.naturalWidth > 0 && width > 0 && height > 0 ? "DRAWN" : "NOT DRAWN"}, ${img.currentSrc.split("/").pop()} ${img.naturalWidth}x${img.naturalHeight} in ${Math.round(width)}x${Math.round(height)}`;
};
const readField = (div, name) => {
  const value = div.querySelector("input").value;
  return `${value === name ? "SAYS" : "DOES NOT SAY"} ${name}: "${div.querySelector("label").textContent}" holds "${value}"`;
};
const step = (page) => page.locator("ol.wall > li").filter({ hasText: "The room knows you as" }).first();
const field = (page) => page.locator('xpath=//label[normalize-space(.)="Name"]/following-sibling::input[@value]/..').first();
const LOOKS = { "/": [["home-step", step, readStep]], "/design": [["design-step", step, readStep], ["design-field", field, readField]] };

for (const [width, height, isMobile] of [[390, 844, true], [1440, 900, false]]) {
  for (const [path, looks] of Object.entries(LOOKS)) {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile, hasTouch: isMobile });
    const page = await context.newPage();
    const [errors, missed, stopped] = [[], [], []];
    page.on("pageerror", (error) => errors.push(first(error)));
    page.on("console", (message) => message.type() === "error" && errors.push(`console: ${message.text().slice(0, 200)} (${short(message.location().url)})`));
    page.on("response", (answer) => answer.status() >= 400 && missed.push(`${answer.status()} ${short(answer.url())}`));
    page.on("requestfailed", (request) => request.method() === "GET" && missed.push(`${request.failure()?.errorText} ${short(request.url())}`));
    await page.route("**/*", (route) => {
      if (route.request().method() === "GET") return route.continue();
      stopped.push(route.request().method());
      return route.abort();
    });
    const at = `${path} at ${width}`;
    try {
      const answer = await page.goto(SITE + path, { waitUntil: "load" });
      lines.push(`${at}: answer ${answer.status()}`);
    } catch (error) {
      lines.push(`${at}: NOT MEASURED, ${first(error)}`);
    }
    for (const [name, find, read] of looks) {
      try {
        const target = find(page);
        await target.evaluate((el) => el.scrollIntoView({ block: "center" }), undefined, { timeout: FIND_MS });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(SETTLE_MS);
        await target.screenshot({ path: `${OUT}/${name}-${width}.png`, timeout: FIND_MS });
        lines.push(`${at}: ${name} ${await target.evaluate(read, NAME)}`);
      } catch (error) {
        lines.push(`${at}: ${name} NOT MEASURED, ${first(error)}`);
      }
    }
    const known = (entry) => entry.includes(ANALYTICS);
    lines.push(`${at}: page errors ${listed(errors.filter((e) => !known(e)))}`, `${at}: failed requests ${listed(missed.filter((m) => !known(m)))}`);
    lines.push(`${at}: apart, the analytics script: ${listed([...errors, ...missed].filter(known))}; sending requests stopped by this look: ${stopped.length}`);
    await context.close();
  }
}
await browser.close();
await appendFile(`${OUT}/report.txt`, `${lines.join("\n")}\n`);
console.log(lines.join("\n"));
