// The share card: brand/exports/_source/share-card.html as a JPEG, served from the branch's own folder.
import { mkdirSync, statSync } from "node:fs";
import { chromium } from "playwright";

mkdirSync("out-card", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const outside = [];
page.on("request", (request) => new URL(request.url()).host === "127.0.0.1:8124" || outside.push(request.url()));
await page.goto("http://127.0.0.1:8124/brand/exports/_source/share-card.html", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "out-card/share-card.jpg", type: "jpeg", quality: 90 });
console.log(statSync("out-card/share-card.jpg").size, "bytes; outside:", outside.join(" ") || "none");
await browser.close();
