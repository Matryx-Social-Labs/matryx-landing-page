// The live home page as a visitor gets it: the first screen and the Blend’n section at 390 and 1440, and what is missing or broken in them.
// Only reads: every request that is not a GET is stopped, nothing is typed and no link is followed.
import { appendFile, mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const SITE = "https://www.matrixsociallabs.com/";
const OUT = "out-live";
const LIT_MS = 3000; // the light has spread and the windows are on
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const lines = [];
const say = (ok, text) => lines.push(`${ok ? "ok" : "FAIL"}: ${text}`);

for (const [width, height, isMobile] of [[390, 844, true], [1440, 900, false]]) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile, hasTouch: isMobile });
  const page = await context.newPage();
  const hosts = new Set();
  const wrong = [];
  const stopped = [];
  await page.route("**/*", (route) => {
    if (route.request().method() === "GET") return route.continue();
    stopped.push(`${route.request().method()} ${new URL(route.request().url()).pathname}`);
    return route.abort();
  });
  page.on("request", (r) => r.url().startsWith("http") && hosts.add(new URL(r.url()).host));
  page.on("response", (r) => r.status() >= 400 && wrong.push(`${r.status()} ${r.url()}`));
  page.on("requestfailed", (r) => r.method() === "GET" && wrong.push(`${r.failure()?.errorText} ${r.url()}`));
  page.on("pageerror", (e) => wrong.push(`script: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && !m.text().includes("ERR_FAILED") && wrong.push(`console: ${m.text()}`));

  const answer = await page.goto(SITE, { waitUntil: "load" });
  await page.waitForTimeout(LIT_MS);
  await page.screenshot({ path: `${OUT}/hero-${width}.png` });
  const section = page.locator("#blendn");
  const { y, height: tall } = await section.boundingBox();
  for (let at = 0; at < y + tall; at += height / 2) {
    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), at);
    await page.waitForTimeout(200);
  }
  await page.waitForTimeout(LIT_MS);
  await section.screenshot({ path: `${OUT}/blendn-${width}.png` });

  const seen = await page.evaluate(() => {
    const pictures = [...document.querySelectorAll("main > :first-child img, #blendn img")].filter((el) => el.checkVisibility());
    return {
      title: document.querySelector("h1").innerText.replace(/\s+/g, " "),
      pictures: pictures.map((el) => `${el.currentSrc.split("/").pop()} ${el.complete && el.naturalWidth}`),
      empty: pictures.filter((el) => !el.complete || !el.naturalWidth).length,
      past: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      typed: [...document.querySelectorAll("form input, form textarea")].filter((el) => el.type !== "hidden" && el.value).length,
    };
  });
  say(answer.status() === 200, `${width}: the page answers ${answer.status()}, its heading "${seen.title}"`);
  say(seen.pictures.length > 0 && !seen.empty, `${width}: ${seen.pictures.length} pictures in the two parts, ${seen.empty} empty: ${seen.pictures.join(", ")}`);
  say(seen.past <= 0, `${width}: ${seen.past} px past the side`);
  say([...hosts].every((host) => host === new URL(SITE).host), `${width}: hosts asked: ${[...hosts].join(", ")}`);
  say(!wrong.length, `${width}: failed or in error: ${wrong.join("; ") || "nothing"}`);
  say(!seen.typed, `${width}: fields filled: ${seen.typed}; requests that send something, stopped: ${stopped.join(", ") || "none"}`);
  await context.close();
}
await browser.close();
await appendFile(`${OUT}/report.txt`, `${lines.join("\n")}\n`);
console.log(lines.join("\n"));
for (const line of lines.filter((text) => text.startsWith("FAIL"))) console.log(`::warning title=live::${line}`);
