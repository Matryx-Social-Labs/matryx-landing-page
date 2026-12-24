// The contact block of the live home page at 390 and 1440: one picture each, and where the address stands in its line.
// Only reads: every request that is not a GET is stopped, nothing is typed and no link is followed.
import { appendFile, mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const SITE = "https://www.matrixsociallabs.com/";
const OUT = "out-live";
const SETTLE_MS = 2000; // the block's own entrance is over
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const lines = [];

for (const [width, height, isMobile] of [[390, 844, true], [1440, 900, false]]) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile, hasTouch: isMobile });
  const stopped = [];
  try {
    const page = await context.newPage();
    await page.route("**/*", (route) => {
      if (route.request().method() === "GET") return route.continue();
      stopped.push(route.request().method());
      return route.abort();
    });
    const answer = await page.goto(SITE, { waitUntil: "load" });
    const block = page.locator("#contact");
    await block.scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(SETTLE_MS);
    await block.screenshot({ path: `${OUT}/contact-${width}.png` });
    const seen = await page.evaluate(() => {
      const root = document.documentElement;
      const link = document.querySelector('#contact p a[href^="mailto:"]');
      const line = link.closest("p");
      const box = (el) => (({ left, right, width }) => ({ left, right, width }))(el.getBoundingClientRect());
      const stop = document.createRange();
      stop.selectNodeContents(link.nextSibling);
      const words = document.createRange();
      words.selectNodeContents(line);
      return {
        agent: navigator.userAgent,
        text: line.innerText,
        link: { ...box(link), rows: link.getClientRects().length },
        line: { ...box(line), rows: [...words.getClientRects()].map((r) => r.bottom).sort((a, b) => a - b).filter((bottom, i, all) => !i || bottom - all[i - 1] > 8).length },
        stopBesideAddress: Math.abs(stop.getBoundingClientRect().bottom - [...link.getClientRects()].at(-1).bottom) < 8,
        screen: innerWidth,
        scrollWidth: root.scrollWidth,
        clientWidth: root.clientWidth,
        // An ancestor may clip what runs over, so the page's own width is not enough.
        over: [...document.querySelectorAll("#contact, #contact *")]
          .filter((el) => el.checkVisibility() && (el.getBoundingClientRect().right > root.clientWidth + 0.5 || el.getBoundingClientRect().left < -0.5))
          .map((el) => `${el.tagName.toLowerCase()}${el.name ? `[${el.name}]` : ""}`),
        typed: [...document.querySelectorAll("#contact input, #contact textarea")].filter((el) => el.type !== "hidden" && el.value).length,
      };
    });
    const n = (value) => Math.round(value * 10) / 10;
    lines.push(
      `${width}: address left ${n(seen.link.left)}, right ${n(seen.link.right)}, width ${n(seen.link.width)}, on ${seen.link.rows} row(s); paragraph left ${n(seen.line.left)}, right ${n(seen.line.right)}, width ${n(seen.line.width)}, on ${seen.line.rows} row(s); full stop beside the address: ${seen.stopBesideAddress ? "yes" : "NO"}; screen ${seen.screen}; page scroll width ${seen.scrollWidth}, client width ${seen.clientWidth}; in the block past the screen: ${seen.over.join(", ") || "nothing"}`,
      `${width}: answer ${answer.status()}, line "${seen.text}", fields filled ${seen.typed}, sending requests stopped ${stopped.length}, browser "${seen.agent}"`,
    );
  } catch (error) {
    lines.push(`${width}: NOT MEASURED, ${error.message.split("\n")[0]}`);
  }
  await context.close();
}
await browser.close();
await appendFile(`${OUT}/report.txt`, `${lines.join("\n")}\n`);
console.log(lines.join("\n"));
