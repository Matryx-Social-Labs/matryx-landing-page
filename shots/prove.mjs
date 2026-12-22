// The proof for the design system's pull request. The built site is served on the
// runner's own localhost, never on a public address. One part a call:
//   node shots/prove.mjs hosts|sections [390|768|1440]|pictures|motion|older
// SITE is the build to look at, BEFORE the one it is compared with (older), BOARD the board.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const SITE = process.env.SITE ?? "http://127.0.0.1:3001";
const BEFORE = process.env.BEFORE ?? "http://127.0.0.1:3000";
const BOARD = "http://127.0.0.1:8123/matryx-3-lit-windows.html";
const WIDTHS = [[390, 844], [768, 1024], [1440, 900]];
const part = process.argv[2];
const out = `out-${part}`;
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const problems = [];
const check = (ok, what) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${what}`);
  if (!ok) problems.push(what);
};
const finish = async () => {
  await browser.close();
  writeFileSync(`${out}/report.txt`, problems.length ? problems.join("\n") : "every check passed");
  // A finding is a warning on a green run: a red run means that the job itself broke. Read the warnings.
  for (const problem of problems) console.log(`::warning title=${part}::${problem}`);
  process.exit(0);
};
const open = async (url, [width, height], options = {}) => {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, ...options });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  return page;
};
// Every screen of the page once, so that what loads or changes on the way has done so.
const walk = async (page) => {
  const height = await page.evaluate(() => document.body.scrollHeight);
  const step = page.viewportSize().height;
  for (let y = 0; y < height; y += step) {
    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(150);
  }
  await page.waitForTimeout(400);
};

if (part === "hosts") {
  // The page may ask its own host and nobody else: on load, after a full scroll, and after a press.
  const ALLOWED = new Set([new URL(SITE).host]);
  for (const path of (process.env.PATHS ?? "/").split(" ")) {
    for (const size of [WIDTHS[0], WIDTHS[2]]) {
      const context = await browser.newContext({ viewport: { width: size[0], height: size[1] } });
      const page = await context.newPage();
      const asked = new Map();
      const fonts = new Set();
      page.on("request", (request) => {
        const url = new URL(request.url());
        if (["data:", "blob:"].includes(url.protocol)) return;
        asked.set(url.host, (asked.get(url.host) ?? 0) + 1);
        if (request.resourceType() === "font") fonts.add(url.pathname.split("/").pop());
      });
      const seen = (when) => {
        const outside = [...asked.keys()].filter((host) => !ALLOWED.has(host));
        check(outside.length === 0, `${path} at ${size[0]}, ${when}: outside hosts ${outside.length ? outside.join(", ") : "none"}`);
      };
      await page.goto(SITE + path, { waitUntil: "networkidle" });
      seen("on load");
      await walk(page);
      for (const tab of await page.locator('[role="tab"]:not([inert] *)').all()) await tab.click();
      await page.waitForTimeout(2500);
      seen("after a full scroll and a press on every tab");
      console.log(`     ${[...asked].map(([host, n]) => `${host} ${n}`).join(", ")}; fonts fetched: ${fonts.size}`);
      await context.close();
    }
  }
}

const beside = async (name, width, left, right, one = "Board", two = "Build") => {
  const sheet = await browser.newPage({ viewport: { width: width * 2 + 60, height: 400 } });
  const img = (buffer) => `<img src="data:image/png;base64,${buffer.toString("base64")}">`;
  await sheet.setContent(`<style>body{margin:0;padding:20px;display:grid;grid-template-columns:auto auto;gap:8px 20px;justify-content:start;align-items:start;background:#fff;font:16px sans-serif}img{display:block}</style><b>${one}</b><b>${two}</b>${img(left)}${img(right)}`);
  await sheet.screenshot({ path: `${out}/beside-${name}-${width}.png`, fullPage: true });
  await sheet.close();
};
// Words over the map: the lightest thing behind them, against their own colour.
const wordsOverMap = async (path, width) => {
  const map = await open(SITE + path, [width, 900], { reducedMotion: "reduce" });
  const found = await map.evaluate(() => [...document.querySelectorAll("[data-map] :is(h1, p)")].map((el) => ({ words: el.textContent.slice(0, 24), colour: getComputedStyle(el).color, box: el.getBoundingClientRect().toJSON() })));
  await map.addStyleTag({ content: "[data-map] :is(h1, p), [data-map] :is(h1, p) *, header * { color: transparent !important; text-decoration-color: transparent !important }" });
  const picture = (await map.screenshot({ fullPage: true })).toString("base64");
  const least = await map.evaluate(async ({ picture, found }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${picture}`;
    await image.decode();
    const canvas = Object.assign(document.createElement("canvas"), { width: image.width, height: image.height });
    const pen = canvas.getContext("2d");
    pen.drawImage(image, 0, 0);
    const light = (rgb) => rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
    return found.map(({ words, colour, box }) => {
      const { data } = pen.getImageData(Math.ceil(box.x) + 1, Math.ceil(box.y) + 1, Math.floor(box.width) - 3, Math.floor(box.height) - 3); // inside the edge, which falls between two pixels
      let most = 0;
      for (let i = 0; i < data.length; i += 4) most = Math.max(most, light([data[i], data[i + 1], data[i + 2]]));
      return [words, (light(colour.match(/\d+/g).slice(0, 3).map(Number)) + 0.05) / (most + 0.05)];
    });
  }, { picture, found });
  for (const [words, ratio] of least) check(ratio >= (words.startsWith("It only") ? 3 : 4.5), `${path}, words over the map at ${width}: "${words}" ${ratio.toFixed(1)}:1 on the lightest pixel behind them`);
  await map.close();
};

if (part === "sections") {
  // Home, section by section: the board on the left, the build on the right, the same width.
  const SECTIONS = [
    ["1-hero", [".hero"], ["[data-map]"]],
    ["2-blendn", ["#blendn"], ["#blendn"]],
    ["3-rules", [".rules"], ["#blendn + section"]],
    ["4-company", ["#about"], ["#about", "#about + section"]],
    ["5-organizers", ["#organizers"], ["#organizers"]],
    ["6-where-we-are", ["section:has(.stand)"], ["#organizers + section"]],
    ["7-team", ["#team"], ["#team"]],
    ["8-answers", ["#faq"], ["#faq"]],
    ["9-contact", ["#contact"], ["#contact"]],
    ["10-footer", ["footer"], ["footer"]],
  ];
  const still = { reducedMotion: "reduce" };
  // One width a call, one picture at a time: the browser gives up on several tall pictures at once.
  if (process.argv[3]) {
    for (const size of WIDTHS.filter(([w]) => w === Number(process.argv[3]))) {
      const [width] = size;
      const [board, home, before] = await Promise.all([open(`${BOARD}?hero=a`, size, still), open(`${SITE}/`, size, still), open(`${BEFORE}/`, size, still)]);
      await Promise.all([walk(board), walk(home), walk(before)]);
      const cut = async (page, selectors) => {
        const clip = await page.evaluate((list) => {
          const boxes = list.map((selector) => document.querySelector(selector).getBoundingClientRect());
          const y = Math.min(...boxes.map((b) => b.top)) + scrollY;
          return { x: 0, y, width: innerWidth, height: Math.max(...boxes.map((b) => b.bottom)) + scrollY - y };
        }, selectors);
        return [await page.screenshot({ fullPage: true, clip }), Math.round(clip.height)];
      };
      for (const [name, left, right] of SECTIONS) {
        const [one, tall] = await cut(board, left);
        const [two, high] = await cut(home, right);
        console.log(`     ${name} at ${width}: board ${tall} px, build ${high} px high`);
        await beside(name, width, one, two);
      }
      await home.screenshot({ path: `${out}/home-${width}.png`, fullPage: true });
      await before.screenshot({ path: `${out}/today-${width}.png`, fullPage: true });
      for (const w of width === 390 ? [390, 320] : [width]) {
        await home.setViewportSize({ width: w, height: size[1] });
        const over = await home.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        check(over <= 0, `home at ${w}: runs ${over} px past the side`);
      }
      const lost = await open(`${SITE}/nothing-here`, size, still);
      await lost.screenshot({ path: `${out}/lost-${width}.png` });
    }
    await finish();
  }
  for (const width of [390, 768, 1024, 1120, 1280, 1440]) await wordsOverMap("/", width);
  for (const [width, scale] of [[390, 3], [412, 1.75], [768, 2], [1440, 1], [1440, 2]]) {
    const map = await open(`${SITE}/`, [width, 900], { ...still, deviceScaleFactor: scale, isMobile: width < 700 });
    console.log(`     ${width} px at ${scale}x takes ${await map.locator("[data-map] img").evaluate((el) => `${el.currentSrc.split("/").pop()} drawn ${Math.round(el.getBoundingClientRect().width)} px wide`)}`);
    await map.close();
  }

  // Every word on the page, the answers that are closed too.
  const page = await open(`${SITE}/`, WIDTHS[2], still);
  writeFileSync(`${out}/words.txt`, await page.evaluate(() => {
    document.querySelectorAll("details").forEach((d) => (d.open = true));
    return [document.title, document.querySelector('meta[name="description"]').content, ...[...document.querySelectorAll("img[alt], [role=img]")].map((el) => el.alt || el.ariaLabel).filter(Boolean), document.body.innerText].join("\n");
  }));
  const reply = await page.request.get(`${SITE}/nothing-here`);
  check(reply.status() === 404 && (await reply.text()).includes("noindex"), `a link that leads nowhere answers ${reply.status()} and stays out of search`);

  // Links on the page itself land on what they name.
  const targets = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")))]);
  for (const target of targets) check((await page.locator(target).count()) === 1, `${target} is on the page once`);

  // The answers with a keyboard: the first is open, Enter opens another and closes it again.
  const answers = await open(`${SITE}/`, WIDTHS[0], still);
  const states = () => answers.evaluate(() => [...document.querySelectorAll("#faq details")].map((d) => d.open));
  check((await states()).join() === "true,false,false,false,false,false", "the first answer is open, the rest are closed");
  await answers.locator("#faq summary").nth(1).focus();
  await answers.screenshot({ path: `${out}/answer-focus-390.png` });
  await answers.keyboard.press("Enter");
  check((await states())[1], "Enter opens an answer");
  await answers.keyboard.press("Enter");
  check(!(await states())[1], "and closes it");
  const small = await answers.evaluate(() => [...document.querySelectorAll("a, button, summary, input, textarea")].filter((el) => !el.closest("dialog, [inert], [aria-hidden=true], p") && el.getBoundingClientRect().width > 1 && el.getBoundingClientRect().height < 44).map((el) => `${el.textContent.trim().slice(0, 30)} ${Math.round(el.getBoundingClientRect().height)}`));
  check(small.length === 0, `things to press under 44 px high: ${small.join(", ") || "none"}`);
  // Without a script the page is all there, but for the form: in its place, a line with the address.
  const plain = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const bare = await plain.newPage();
  await bare.goto(`${SITE}/`, { waitUntil: "load" });
  await bare.waitForTimeout(1500);
  await bare.screenshot({ path: `${out}/no-script-1440.png` });
  for (const [width, height] of [WIDTHS[2], WIDTHS[0]]) {
    await bare.setViewportSize({ width, height });
    await bare.locator("#contact").screenshot({ path: `${out}/no-script-contact-${width}.png` });
    // Playwright's own text search leaves out what is in a <noscript>.
    const line = await bare.locator("#contact noscript p").evaluate((p) => p.checkVisibility() && p.innerText).catch(() => "nothing");
    check(line === "This form needs JavaScript. Without it, write to contact@matrixsociallabs.com.", `without a script at ${width}: the line stands in the form's place`);
    check((await bare.locator("#contact").getByRole("link", { name: "contact@matrixsociallabs.com" }).count()) === 2, `without a script at ${width}: its address is a mail link`);
    const left = await bare.locator("#contact").locator("input, textarea, button").evaluateAll((all) => all.filter((el) => el.checkVisibility()).length);
    check(left === 0, `without a script at ${width}: ${left} fields and buttons are shown`);
  }
  check(!(await page.locator("#contact noscript").evaluate((el) => el.checkVisibility())) && (await page.locator("#contact form").isVisible()), "with a script that line is not shown, and the form is");
  // Sent before the script is ready: the words must not end up in the address.
  const slow = await browser.newPage();
  await slow.route(/\.js(\?|$)/, (route) => route.abort());
  await slow.goto(`${SITE}/`, { waitUntil: "load" });
  await slow.getByRole("textbox", { name: "Name" }).fill("Test Person");
  await slow.getByRole("textbox", { name: "Email" }).fill("test@example.com");
  await slow.getByRole("textbox", { name: "Message" }).fill("Ten letters or more.");
  await slow.getByRole("button", { name: "Send" }).click();
  await slow.waitForLoadState("load");
  check(!/Test|example|letters/.test(slow.url()), `sent before the script is ready the form leaves the address at ${slow.url()}`);

  // The first window: "Hold the pass below to check in" ends 328 px down the still (640 by 1391) and is cut off; "You’re in." is whole.
  for (const width of [320, 390, 768, 1023, 1024, 1120, 1280, 1440, 1920, 2560]) {
    const pg = await open(`${SITE}/`, [width, 900], still);
    const { line, said, high } = await pg.locator("#blendn .window").first().evaluate((el) => {
      const [frame, img] = [el.getBoundingClientRect(), el.querySelector("img").getBoundingClientRect()];
      const scale = Math.max(img.width / 640, img.height / 1391);
      const at = (y) => Math.round(img.top + (img.height - 1391 * scale) / 2 + y * scale - frame.top);
      return { line: at(328), said: [at(1009), at(1343)], high: Math.round(frame.height) };
    });
    check(line < 0 && said[0] > 0 && said[1] < high, `the first window at ${width}: the line on the pass ends ${line} px from its top edge, “You’re in.” stands at ${said.join(" to ")} of ${high} px`);
    if ([390, 768, 1024, 1440].includes(width)) await pg.locator("#blendn .window").first().screenshot({ path: `${out}/window-1-${width}.png` });
    await pg.close();
  }

  // The headings as a screen reader lists them, and what the footer's links are called.
  writeFileSync(`${out}/outline.txt`, (await page.evaluate(() => [
    ...[...document.querySelectorAll("h1, h2, h3")].map((h) => `${"  ".repeat(h.tagName[1] - 1)}${h.tagName} ${h.textContent.trim()}${h.classList.contains("sr-only") ? "   (not shown on screen)" : ""}`),
    "", ...[...document.querySelectorAll("footer ul a[aria-label]")].map((a) => `link "${a.ariaLabel}", on screen "${a.textContent.trim()}"`),
  ])).join("\n"));

  // Print shows every answer.
  await page.evaluate(() => document.querySelectorAll("details").forEach((d, i) => (d.open = i === 0)));
  const shown = () => page.evaluate(() => [...document.querySelectorAll("#faq details p")].filter((p) => p.checkVisibility()).length);
  check((await shown()) === 1, "on screen one answer is open");
  await page.emulateMedia({ media: "print" });
  check((await shown()) === 6, `on paper ${await shown()} answers of 6 are there`);
  await page.pdf({ path: `${out}/print.pdf`, format: "A4" });

  // Wider than the board: no words squeezed into a few letters a line, nothing past the side.
  for (const [width, height] of [[1024, 768], [1120, 800], [1280, 800], [1440, 900], [1680, 1050], [1920, 1080], [2560, 1440], [3440, 1440]]) {
    const wide = await open(`${SITE}/`, [width, height], still);
    await walk(wide);
    check(width >= 1024 && (await wide.locator("header").evaluate((el) => el.offsetHeight)) === 80, `home at ${width}: the bar is one row`);
    const { over, tight } = await wide.evaluate(() => ({
      over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      tight: [...document.querySelectorAll("#blendn li h3, #blendn li p")].map((el) => Math.round(el.getBoundingClientRect().width)),
    }));
    check(over <= 0, `home at ${width}: runs ${over} px past the side`);
    check(Math.min(...tight) >= (width < 1200 ? 220 : 272), `home at ${width}: the words under the windows are ${tight.join(", ")} px wide`);
    if (width > 1700) await wide.screenshot({ path: `${out}/home-${width}.jpg`, fullPage: true, type: "jpeg", quality: 80 });
    await wide.close();
  }

  // The menu, then a link in it: the keyboard goes on from the section, not from the menu's button.
  const phone = await open(`${SITE}/`, WIDTHS[0], still);
  await phone.getByRole("button", { name: "Open menu" }).click();
  await phone.locator("dialog a[href='#team']").focus();
  await phone.keyboard.press("Enter");
  await phone.waitForTimeout(400);
  await phone.keyboard.press("Tab");
  const next = await phone.evaluate(() => ({ inTeam: Boolean(document.activeElement.closest("#team")), at: document.activeElement.outerHTML.slice(0, 120), top: Math.round(document.querySelector("#team").getBoundingClientRect().top) }));
  check(next.inTeam, `after Menu, Team, the next stop is in the team section (its top at ${next.top} px): ${next.at}`);

  // Text at twice its size with the window as it is, and text spacing (WCAG 1.4.12).
  const overlaps = (pg) => pg.evaluate(() => {
    const box = (el) => el.getBoundingClientRect();
    const credit = box(document.querySelector("[data-map] .wrap > p"));
    return [...document.querySelectorAll("[data-map] h1, [data-map] .wrap > div p, [data-map] .wrap > div a")].filter((el) => { const b = box(el); return b.left < credit.right && b.right > credit.left && b.top < credit.bottom && b.bottom > credit.top; }).map((el) => el.textContent.trim().slice(0, 40));
  });
  // The footer's handles at twice the size on a phone: inside the page.
  const large = await open(`${SITE}/`, WIDTHS[0], still);
  await large.addStyleTag({ content: "html { font-size: 200% !important }" });
  const pills = await large.evaluate(() => [...document.querySelectorAll('footer a[href*="instagram"]')].map((a) => a.getBoundingClientRect()).map((b) => [Math.round(b.left), Math.round(b.right), Math.round(b.height)]));
  check(pills.every(([left, right, high]) => left >= 0 && right <= 390 && high >= 44), `the Instagram links at 390 with text at 200%: left, right, height ${pills.join(" | ")}`);
  await large.locator("footer").screenshot({ path: `${out}/text-200-footer-390.png` });
  await large.close();
  const past = (pg) => pg.evaluate(() => [document.documentElement.scrollWidth - document.documentElement.clientWidth, [...document.querySelectorAll("header *, main *, footer *")].filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && !el.closest("[aria-hidden=true], [data-map] picture, .window, dialog, #team") && el.checkVisibility()).slice(0, 5).map((el) => `${el.tagName.toLowerCase()} ${el.textContent.trim().slice(0, 30)} ${Math.round(el.getBoundingClientRect().right)}`)]);
  for (const [name, size, css] of [
    ["text-200-1440", [1440, 900], "html { font-size: 200% !important }"],
    ["text-200-1024", [1024, 768], "html { font-size: 200% !important }"],
    ["spacing-320", [320, 640], "* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important } p { margin-bottom: 2em !important }"],
  ]) {
    const pg = await open(`${SITE}/`, size, still);
    await pg.addStyleTag({ content: css });
    await walk(pg);
    await pg.evaluate(() => scrollTo(0, 0));
    const [over, what] = await past(pg);
    check(over <= 0 && !what.length, `${name}: ${over} px past the side ${what.join(" | ")}`);
    const edge = await pg.evaluate(() => Math.min(...[...document.querySelectorAll("#blendn li h3")].map((el) => el.getBoundingClientRect().left)));
    check(edge >= 16, `${name}: the words under the windows start ${Math.round(edge)} px from the edge`);
    const on = await overlaps(pg);
    check(!on.length, `${name}: the line on invented events stands on ${on.join(" | ") || "nothing"}`);
    await pg.screenshot({ path: `${out}/${name}.jpg`, fullPage: true, type: "jpeg", quality: 80 });
    await pg.close();
  }
}

if (part === "credit") {
  // The map's credit: once on a page, in the footer, read without opening anything, at every width.
  const NAMES = { OpenFreeMap: "https://openfreemap.org/", OpenMapTiles: "https://www.openmaptiles.org/", OpenStreetMap: "https://www.openstreetmap.org/copyright" };
  for (const path of ["/", "/design", "/nothing-here"]) {
    for (const width of [320, 390, 768, 1024, 1440, 2560]) {
      const pg = await open(SITE + path, [width, 900], { reducedMotion: "reduce" });
      await walk(pg);
      const found = await pg.evaluate(() => {
        const TEXT = "Map: OpenFreeMap © OpenMapTiles © OpenStreetMap contributors";
        const lines = [...document.querySelectorAll("footer p")].filter((p) => p.textContent.trim() === TEXT);
        const elsewhere = [...document.querySelectorAll("p, a, li, span")].filter((el) => !el.closest("footer") && /OpenFreeMap|OpenMapTiles|OpenStreetMap/.test(el.textContent)).length;
        const invented = [...document.querySelectorAll("[data-map] p")].find((p) => p.textContent.trim() === "The events on the map are invented.");
        const [line] = lines;
        if (!line) return { count: 0, elsewhere };
        line.scrollIntoView({ block: "center", behavior: "instant" });
        const light = (colour) => colour.match(/[\d.]+/g).slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
        let ground = line;
        while (getComputedStyle(ground).backgroundColor === "rgba(0, 0, 0, 0)") ground = ground.parentElement;
        const behind = light(getComputedStyle(ground).backgroundColor);
        const box = line.getBoundingClientRect();
        // Rows of words, without the padding of the box they stand in.
        const rows = (el) => { const range = document.createRange(); range.selectNodeContents(el); return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size; };
        const one = (el) => {
          const [{ x, y, width: w, height: h }] = el.getClientRects();
          const top = document.elementFromPoint(x + w / 2, y + h / 2);
          return { text: el.textContent, href: el.href, size: parseFloat(getComputedStyle(el).fontSize), ratio: (light(getComputedStyle(el).color) + 0.05) / (behind + 0.05), seen: el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && (top === el || el.contains(top)) };
        };
        return { count: lines.length, elsewhere, folded: Boolean(line.closest("details, dialog, [inert], [aria-hidden=true]")), left: box.left, right: box.right, rows: Math.round(box.height / parseFloat(getComputedStyle(line).lineHeight)), line: one(line), links: [...line.querySelectorAll("a")].map(one), invented: invented ? { rows: rows(invented), left: Math.round(invented.getBoundingClientRect().left) } : null };
      });
      const parts = [found.line, ...(found.links ?? [])];
      const least = (key) => Math.min(...parts.map((p) => p?.[key] ?? 0));
      const linked = Object.entries(NAMES).every(([name, href]) => found.links?.some((a) => a.text === name && a.href === href));
      check(found.count === 1 && !found.elsewhere && !found.folded && linked && parts.every((p) => p?.seen) && least("size") >= 11 && least("ratio") >= 4.5 && found.left >= 0 && found.right <= width, `${path} at ${width}: the credit ${found.count} time(s) in the footer, ${found.elsewhere} elsewhere, 3 names linked: ${linked}, in sight: ${parts.every((p) => p?.seen)}, ${least("size")} px, ${least("ratio").toFixed(1)}:1, ${found.rows} row(s)`);
      if (path !== "/nothing-here") check(found.invented?.rows === 1, `${path} at ${width}: "The events on the map are invented." on ${found.invented?.rows} row(s), ${found.invented?.left} px from the left`);
      await pg.close();
    }
  }
  for (const [width, height] of WIDTHS) {
    const pg = await open(`${SITE}/`, [width, height], { reducedMotion: "reduce", deviceScaleFactor: 2 });
    await pg.screenshot({ path: `${out}/hero-${width}.png` });
    await walk(pg);
    await pg.locator("footer").screenshot({ path: `${out}/footer-${width}.png` });
    await pg.close();
  }
  // The first window with the cover that is in the branch, and with each alternate, drawn by the [screens] job.
  for (const [width, height] of WIDTHS) {
    for (const cover of ["pick", "alternate-a", "alternate-b"]) {
      const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: "reduce" });
      const pg = await context.newPage();
      let drawn = 0;
      if (cover !== "pick") await pg.route(/\/screens\/check-in-/, (route) => { drawn += 1; return route.fulfill({ path: `drawn/cover-${cover}.png`, contentType: "image/png" }); });
      await pg.goto(`${SITE}/`, { waitUntil: "load" });
      await walk(pg);
      const first = pg.locator("#blendn li").first();
      await first.scrollIntoViewIfNeeded();
      check(await first.locator("img").evaluateAll((all) => all.length > 0 && all.every((img) => img.complete && img.naturalWidth > 0)) && (cover === "pick" || drawn > 0), `window 1 at ${width} with the ${cover}`);
      await first.screenshot({ path: `${out}/window-1-${cover}-${width}.png` });
      await context.close();
    }
  }
}

if (part === "pictures") {
  // The same part on the board and in the build, side by side.
  const PARTS = [
    ["panes", ".panes", ".wall"],
    ["cards", ".duo", 'ul:has(> li.bg-window-2.content-end.min-h-80)'],
    ["status", ".stand", 'section:has(> h2:text-is("Status windows")) > div'],
    ["form", ".talk .form", "form >> nth=0"],
    ["footer", ".foot", "footer"],
  ];
  const still = { reducedMotion: "reduce" };
  await Promise.all(
    WIDTHS.map(async (size) => {
      const [width] = size;
      const [board, build, home] = await Promise.all([open(BOARD, size, still), open(`${SITE}/design`, size, still), open(`${SITE}/`, size, still)]);
      const shots = [["hero", await board.screenshot(), await build.screenshot()]];
      await Promise.all([walk(board), walk(build), walk(home)]);
      for (const [name, left, right] of PARTS) shots.push([name, await board.locator(left).first().screenshot(), await build.locator(right).first().screenshot()]);
      for (const [name, page] of [["design", build], ["home", home]]) {
        await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await page.screenshot({ path: `${out}/${name}-${width}.png`, fullPage: true });
      }
      for (const [name, ...pair] of shots) await beside(name, width, ...pair);
      // Nothing runs past the side of the screen, at this width and at 320.
      for (const [name, page] of [["design", build], ["home", home]]) {
        for (const w of width === 390 ? [390, 320] : [width]) {
          await page.setViewportSize({ width: w, height: size[1] });
          const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
          check(over <= 0, `${name} at ${w}: runs ${over} px past the side`);
        }
      }
    }),
  );

  // Which file of the map a screen takes.
  for (const [width, scale] of [[390, 3], [412, 1.75], [768, 2], [1440, 1], [1440, 2]]) {
    const map = await open(`${SITE}/design`, [width, 900], { ...still, deviceScaleFactor: scale, isMobile: width < 700 });
    console.log(`     ${width} px at ${scale}x takes ${await map.locator("[data-map] img").evaluate((el) => `${el.currentSrc.split("/").pop()} drawn ${Math.round(el.getBoundingClientRect().width)} px wide`)}`);
    await map.close();
  }

  for (const width of [390, 1024, 1440]) await wordsOverMap("/design", width);

  // What a hand and a keyboard do to the parts.
  const page = await open(`${SITE}/design`, WIDTHS[2], still);
  const actions = page.locator("#actions");
  await actions.scrollIntoViewIfNeeded();
  const state = async (name, act, locator) => {
    await act();
    await page.waitForTimeout(250);
    const box = await locator.boundingBox();
    await page.screenshot({ path: `${out}/state-${name}.png`, clip: { x: box.x - 16, y: box.y - 16, width: box.width + 32, height: box.height + 32 } });
  };
  for (const [ground, nth] of [["paper", 0], ["night", 2], ["window", 3]]) {
    for (const [kind, label] of [["main", "Get Blend’n"], ["lined", "How it works for organizers"]]) {
      const button = actions.getByRole("link", { name: label }).nth(kind === "main" ? nth * 2 : nth);
      await button.scrollIntoViewIfNeeded();
      await state(`${kind}-${ground}-hover`, () => button.hover(), button);
      await state(`${kind}-${ground}-pressed`, () => page.mouse.down(), button);
      await page.mouse.move(2, 2);
      await page.mouse.up();
      await state(`${kind}-${ground}-focus`, async () => {
        await page.keyboard.press("Shift");
        await button.focus();
      }, button);
    }
  }
}

if (part === "motion") {
  const strip = async (name, frames, width) => {
    const sheet = await browser.newPage({ viewport: { width: (width + 12) * frames.length + 12, height: 200 } });
    await sheet.setContent(`<style>body{margin:0;padding:12px;display:flex;gap:12px;background:#fff;font:14px sans-serif}img{display:block;width:${width}px}</style>${frames.map(([label, shot]) => `<div>${label}<img src="data:image/png;base64,${shot.toString("base64")}"></div>`).join("")}`);
    await sheet.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    await sheet.close();
  };
  for (const size of [WIDTHS[0], WIDTHS[2]]) {
    const page = await open(`${SITE}/`, size);
    const shown = size[0] === 390 ? 260 : 480;
    const frames = [];
    for (const at of [0, 250, 350, 450, 600, 1220]) {
      const found = await page.evaluate((time) => {
        const spread = document.querySelector(".dusk").getAnimations({ subtree: false });
        // Finished animations with no forwards fill leave getAnimations(): start it again.
        const all = spread.length ? spread : (window.__spread ?? []);
        window.__spread = all;
        all.forEach((a) => { a.pause(); a.currentTime = time; });
        return all.length;
      }, at).catch(() => 0);
      if (!found) {
        await page.reload({ waitUntil: "domcontentloaded" });
        await page.evaluate((time) => {
          window.__spread = document.querySelector(".dusk").getAnimations();
          window.__spread.forEach((a) => { a.pause(); a.currentTime = time; });
        }, at);
        await page.waitForLoadState("load");
      }
      await page.waitForTimeout(80);
      frames.push([`${at} ms`, await page.screenshot()]);
    }
    await strip(`spread-${size[0]}`, frames, shown);
    const wall = [];
    for (const share of [0.2, 0.32, 0.4, 0.48, 0.56]) {
      await page.evaluate((s) => {
        const box = document.querySelector(".wall").getBoundingClientRect();
        scrollTo({ top: box.top + scrollY - innerHeight + s * (innerHeight + box.height), behavior: "instant" });
      }, share);
      await page.waitForTimeout(200);
      wall.push([`${Math.round(share * 100)}% through`, await page.screenshot()]);
    }
    await strip(`windows-${size[0]}`, wall, shown);

    // Reduced motion: lit from the first frame, and the same picture a second later.
    const calm = await open(`${SITE}/`, size, { reducedMotion: "reduce" });
    const first = await calm.screenshot();
    await calm.waitForTimeout(1300);
    const later = await calm.screenshot();
    check(first.equals(later), `reduced motion at ${size[0]}: the first frame and the frame 1.3 s later are the same picture`);
    await calm.locator(".wall").scrollIntoViewIfNeeded();
    await calm.evaluate(() => {
      const box = document.querySelector(".wall").getBoundingClientRect();
      scrollTo({ top: box.top + scrollY - innerHeight * 0.75, behavior: "instant" });
    });
    await calm.waitForTimeout(300);
    await strip(`reduced-${size[0]}`, [["reduced, on load", first], ["reduced, the panes just in view", await calm.screenshot()]], shown);
    for (const path of ["/", "/design"]) {
      await calm.goto(SITE + path, { waitUntil: "load" });
      await walk(calm);
      const running = await calm.evaluate(() => document.getAnimations().flatMap((a) => a.effect.getKeyframes().some((k) => "transform" in k || "left" in k) ? [a.animationName ?? a.transitionProperty] : []));
      check(running.length === 0, `reduced motion at ${size[0]}, ${path}: movements running: ${running.join(", ") || "none"}`);
    }

    // Weight of the motion: layout shift and long tasks over the load and one scroll.
    for (const path of ["/", "/design"]) {
      const context = await browser.newContext({ viewport: { width: size[0], height: size[1] } });
      const timed = await context.newPage();
      await timed.addInitScript(() => {
        window.__cls = 0;
        window.__long = [];
        new PerformanceObserver((list) => list.getEntries().forEach((e) => (window.__cls += e.hadRecentInput ? 0 : e.value))).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => list.getEntries().forEach((e) => window.__long.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ type: "longtask", buffered: true });
      });
      await timed.goto(SITE + path, { waitUntil: "load" });
      await timed.waitForTimeout(1500);
      const loaded = await timed.evaluate(() => performance.now());
      await walk(timed);
      const { cls, long } = await timed.evaluate(() => ({ cls: window.__cls, long: window.__long }));
      check(cls < 0.001, `${path} at ${size[0]}: layout shift over load and scroll ${cls.toFixed(4)}`);
      check(long.every(([start]) => start < loaded), `${path} at ${size[0]}: long tasks while scrolling: ${long.filter(([start]) => start >= loaded).map(([s, d]) => `${d} ms at ${s}`).join(", ") || "none"} (on load: ${long.filter(([start]) => start < loaded).map(([s, d]) => `${d} ms at ${s}`).join(", ") || "none"})`);
      await context.close();
    }
  }

  // The menu: a modal dialog that gives the keyboard back.
  const phone = await open(`${SITE}/`, WIDTHS[0]);
  await phone.keyboard.press("Tab");
  check((await phone.evaluate(() => document.activeElement.textContent)) === "Skip to content", "the first stop is Skip to content");
  await phone.screenshot({ path: `${out}/skip-390.png` });
  const opener = phone.getByRole("button", { name: "Open menu" });
  await opener.focus();
  await phone.keyboard.press("Enter");
  await phone.waitForTimeout(150);
  await phone.screenshot({ path: `${out}/menu-390.png` });
  check(await phone.evaluate(() => document.querySelector("dialog").matches(":modal")), "the menu is modal");
  check((await phone.evaluate(() => getComputedStyle(document.documentElement).overflowY)) === "hidden", "the page behind the menu does not scroll");
  for (let i = 0; i < 12; i += 1) await phone.keyboard.press("Tab");
  check(await phone.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest("dialog")), "Tab stays inside the menu");
  await phone.keyboard.press("Escape");
  check(await opener.evaluate((el) => el === document.activeElement), "Escape closes it and focus is back on its button");
  await opener.click();
  await phone.locator("dialog").getByRole("link", { name: "Team" }).click();
  // A long way down, and it glides there.
  let was = -1;
  for (let now = 0; now !== was; now = await phone.evaluate(() => scrollY)) {
    was = now;
    await phone.waitForTimeout(300);
  }
  const top = await phone.evaluate(() => document.querySelector("#team").getBoundingClientRect().top);
  check(Math.abs(top) < 60 && !(await phone.evaluate(() => document.querySelector("dialog").open)), `a link closes the menu and goes to its section (${Math.round(top)} px from the top)`);
  await opener.evaluate((el) => el.click());
  await phone.setViewportSize({ width: 1100, height: 800 });
  await phone.waitForTimeout(200);
  check(!(await phone.evaluate(() => document.querySelector("dialog").open)), "a menu left open closes when the bar has room for the links");

  // The form: an error at its field, and one that is ours. No mail can leave: the runner has no key.
  const form = await open(`${SITE}/`, WIDTHS[0]);
  await form.getByRole("textbox", { name: "Name", exact: true }).fill("Cosmic Panda");
  await form.getByRole("textbox", { name: "Email", exact: true }).fill("panda@example");
  await form.getByRole("textbox", { name: "Message", exact: true }).fill("A message that is long enough to send.");
  await form.getByRole("button", { name: "Send" }).click();
  await form.waitForTimeout(1200);
  const email = await form.evaluate(() => {
    const el = document.activeElement;
    return [el.name, el.getAttribute("aria-invalid"), document.getElementById(el.getAttribute("aria-describedby"))?.textContent];
  });
  check(email[0] === "email" && email[1] === "true" && !!email[2], `a wrong email takes focus with its error: ${email.join(" | ")}`);
  await form.screenshot({ path: `${out}/form-field-390.png` });
  await form.getByRole("textbox", { name: "Email", exact: true }).fill("panda@example.com");
  await form.getByRole("button", { name: "Send" }).click();
  await form.waitForTimeout(1200);
  const said = await form.locator("form [role=status]").textContent();
  check(said.startsWith("That didn’t send."), `what the page says when it cannot send: ${said}`);
  check((await form.getByRole("textbox", { name: "Message", exact: true }).inputValue()) !== "", "the message is still there after an error");
  const box = await form.locator("form [role=status]").boundingBox();
  check(box.y >= 0 && box.y + box.height <= 844, `and it is on the screen (${Math.round(box.y)} to ${Math.round(box.y + box.height)} of 844 px)`);
  await form.screenshot({ path: `${out}/form-failed-390.png` });
}

if (part === "older") {
  // Pages not rebuilt in this pull request: the same elements, before and after. Numbers only, no pictures and no words.
  const routes = Object.values(JSON.parse(readFileSync(process.env.ROUTES, "utf8"))).filter((r) => !r.startsWith("/api") && !r.startsWith("/_") && !/\.|image|icon/.test(r) && !["/", "/design"].includes(r));
  const measure = (page) =>
    page.evaluate(() =>
      [...document.querySelectorAll("body *")].filter((el) => !el.closest("svg, script, [inert]") && el.getBoundingClientRect().width).map((el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const face = s.fontFamily.replace(/["_]/g, "").toLowerCase().match(/manrope|fraunces|jetbrains/g)?.at(-1);
        return { what: `${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 3).join(".")}`, face, size: s.fontSize, weight: s.fontWeight, colour: s.color, ground: s.backgroundColor, edge: `${s.borderTopWidth} ${s.borderTopColor}`, width: Math.round(r.width), height: Math.round(r.height) };
      }),
    );
  for (const [i, route] of routes.entries()) {
    for (const size of [WIDTHS[0], WIDTHS[2]]) {
      const [before, after] = await Promise.all([BEFORE, SITE].map(async (base) => measure(await open(base + route, size, { reducedMotion: "reduce" }))));
      console.log(`older page ${i + 1} at ${size[0]}: ${before.length} elements before, ${after.length} after`);
      const changed = {};
      before.forEach((b, n) => {
        const a = after[n];
        for (const key of a ? Object.keys(b) : []) if (a[key] !== b[key] && !(["width", "height"].includes(key) && Math.abs(a[key] - b[key]) < 3)) (changed[key] ??= []).push(`${b.what} ${b[key]} -> ${a[key]}`);
      });
      for (const [key, list] of Object.entries(changed)) console.log(`  ${key}: ${list.length}\n    ${list.slice(0, 12).join("\n    ")}`);
    }
  }
}

await finish();
