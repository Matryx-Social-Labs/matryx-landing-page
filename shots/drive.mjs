// Reads one live site as a visitor with a keyboard would, and writes tables and pictures to out-drive/.
// It only reads: a request that is not a GET is stopped, a form's submit is stopped in the page, nothing is typed into a field.
// A reading that cannot be made is written down by name; the script still ends with 0. Usage: node shots/drive.mjs <list of pages>
import { appendFileSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";
import pngjs from "pngjs";

const { PNG } = pngjs;
const OUT = "out-drive";
const OURS = ["www.matrixsociallabs.com", "www.blendn.app", "organizers.blendn.app", "dashboard.blendn.app", "api.blendn.app"];
const OUR_DOMAINS = [".matrixsociallabs.com", ".blendn.app"];
const LINK_AGENT = "landing-lane-link-check/1.0";
const LEFT_OUT = "(left out by rule)";
const NOT_FOUND = "/no-such-page";
const SIZES = { 390: { width: 390, height: 844 }, 768: { width: 768, height: 1024 }, 1440: { width: 1440, height: 900 } };
const PHONE = 390;
const DESK = 1440;
const SETTLE_MS = 900;
const MAX_STOPS = 150;
const FOCUS_PAD = 8;
const CHANGED = 60; // sum of the three colour differences from which a pixel counts as changed
const MIN_TARGET = 24;

const urls = (await readFile(process.argv[2], "utf8")).split("\n").filter(Boolean);
const HOME = urls[0];
const pathOf = (url) => new URL(url).pathname;
const failed = [];
const counts = { stopped: {}, answered: 0, submitted: 0, elsewhere: new Set() };
// Whatever a page, an error or a selector says, a host of ours that is not in OURS is not written down.
const scrub = (text) => text.replace(/(?:[\w-]+\.)*(?:matrixsociallabs\.com|blendn\.app)/gi, (host) => (OURS.includes(host.toLowerCase()) ? host : LEFT_OUT));
// Written line by line, so that a run that is cut short still leaves what it read.
const say = (line) => {
  console.log(scrub(line));
  appendFileSync(`${OUT}/report.txt`, `${scrub(line)}\n`);
};
const save = (file, rows) => writeFile(`${OUT}/${file}`, scrub(Array.isArray(rows) ? rows.join("\n") : rows) + "\n");
await mkdir(`${OUT}/focus`, { recursive: true });
await mkdir(`${OUT}/frames`, { recursive: true });

async function reading(name, make) {
  try {
    await make();
  } catch (error) {
    failed.push(`${name}: ${String(error.message).split("\n")[0]}`);
  }
}

// A link we do not call is named by its host only, and one on a domain of ours that is not in OURS not even so.
const isLeftOut = (host) => !OURS.includes(host) && OUR_DOMAINS.some((domain) => host.endsWith(domain));
const shown = (href) => {
  if (!/^https?:/.test(href)) return href && `${href.split(":")[0]}: address`;
  const { host, pathname, hash } = new URL(href);
  if (isLeftOut(host)) return LEFT_OUT;
  return host === new URL(HOME).host ? pathname + hash : host + (OURS.includes(host) ? pathname + hash : "");
};

const browser = await chromium.launch({ args: ["--font-render-hinting=none"] });

async function open(url, size, reducedMotion = "reduce") {
  const context = await browser.newContext({ viewport: SIZES[size], reducedMotion, serviceWorkers: "block" });
  const seen = { errors: [], bad: [] };
  await context.route("**/*", (route) => {
    const request = route.request();
    const { host, pathname } = new URL(request.url());
    if (request.method() === "GET") return route.continue();
    const kind = `${request.method()} ${host === new URL(HOME).host ? pathname : host}`;
    counts.stopped[kind] = (counts.stopped[kind] ?? 0) + 1;
    return route.abort("blockedbyclient");
  });
  await context.addInitScript(() => {
    window.__submits = 0;
    addEventListener("submit", (event) => { window.__submits += 1; event.preventDefault(); event.stopImmediatePropagation(); }, true);
  });
  const page = await context.newPage();
  page.on("response", (answer) => {
    const { host, pathname } = new URL(answer.url());
    if (answer.request().method() !== "GET") counts.answered += 1;
    if (host && host !== new URL(HOME).host) counts.elsewhere.add(isLeftOut(host) ? LEFT_OUT : host);
    if (answer.status() >= 400 && !pathname.endsWith(NOT_FOUND)) seen.bad.push(`${answer.status()} ${host}${pathname}`);
  });
  page.on("console", (message) => {
    const text = message.text();
    // Not the page's faults: what this script stopped, and the 404 that is asked for.
    const isOurs = text.includes("ERR_BLOCKED_BY_CLIENT") || (url.endsWith(NOT_FOUND) && text.includes("status of 404"));
    if (message.type() === "error" && !isOurs) seen.errors.push(text.slice(0, 160).replace(/\s+/g, " "));
  });
  page.on("pageerror", (error) => seen.errors.push(`uncaught ${error.message.slice(0, 160)}`));
  const answer = await page.goto(url, { waitUntil: "load", timeout: 45_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(SETTLE_MS);
  return { context, page, seen, status: answer.status(), close: async () => {
    counts.submitted += await page.evaluate(() => window.__submits).catch(() => 0);
    await context.close();
  } };
}

const scrollThrough = (page) => page.evaluate(async () => {
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.7) {
    scrollTo({ top: y, behavior: "instant" });
    await new Promise((done) => setTimeout(done, 150));
  }
  scrollTo({ top: 0, behavior: "instant" });
});

// Runs in the page.
function describeFocus() {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return null;
  const seenBefore = el.dataset.walked === "yes";
  el.dataset.walked = "yes";
  const box = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  const x = Math.min(Math.max(box.x + box.width / 2, 0), innerWidth - 1);
  const y = Math.min(Math.max(box.y + box.height / 2, 0), innerHeight - 1);
  const top = document.elementFromPoint(x, y);
  const labels = el.labels ? [...el.labels].map((label) => label.innerText).join(" ") : "";
  return {
    seenBefore,
    tag: el.tagName.toLowerCase() + (el.type && el.tagName !== "BUTTON" && el.tagName !== "A" ? `[${el.type}]` : ""),
    name: (el.getAttribute("aria-label") || labels || el.innerText || el.getAttribute("title") || "").replace(/\s+/g, " ").trim().slice(0, 70),
    href: el.href || "",
    part: el.closest("header, nav, main, footer")?.tagName.toLowerCase() ?? "none",
    section: el.closest("section[id]")?.id ?? "",
    box: { x: box.x, y: box.y, width: box.width, height: box.height },
    pageY: Math.round(box.y + scrollY),
    inView: box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth,
    covered: Boolean(top) && top !== el && !el.contains(top) && !top.contains(el),
    ring: `${style.outlineStyle === "none" ? "no outline" : `${style.outlineWidth} ${style.outlineStyle} ${style.outlineColor}`}${style.boxShadow === "none" ? "" : ` / shadow ${style.boxShadow.slice(0, 60)}`}`,
  };
}

async function focused(page) {
  const stop = await page.evaluate(describeFocus);
  return stop && shown(stop.href) === LEFT_OUT ? { ...stop, name: LEFT_OUT } : stop;
}

async function calm(page) {
  let last = -1;
  for (let i = 0; i < 20; i += 1) {
    const now = await page.evaluate(() => scrollY);
    if (now === last) return;
    last = now;
    await page.waitForTimeout(60);
  }
}

// How many pixels round the stop change when it loses the focus: 0 means that nobody can see where the focus is.
async function ringPixels(page, stop, file) {
  const view = page.viewportSize();
  const x = Math.max(0, stop.box.x - FOCUS_PAD);
  const y = Math.max(0, stop.box.y - FOCUS_PAD);
  const clip = { x, y, width: Math.min(view.width, stop.box.x + stop.box.width + FOCUS_PAD) - x, height: Math.min(view.height, stop.box.y + stop.box.height + FOCUS_PAD) - y };
  if (clip.width < 1 || clip.height < 1) return null;
  const withFocus = await page.screenshot({ clip, animations: "disabled" });
  await page.evaluate(() => { window.__stop = document.activeElement; window.__stop.blur(); });
  await page.waitForTimeout(180);
  const without = await page.screenshot({ clip, animations: "disabled" });
  await page.evaluate(() => window.__stop.focus({ preventScroll: true }));
  const [a, b] = [PNG.sync.read(withFocus).data, PNG.sync.read(without).data];
  let changed = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i += 4) {
    if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > CHANGED) changed += 1;
  }
  await writeFile(`${OUT}/focus/${file}.png`, withFocus);
  return changed;
}

async function walk(page, size) {
  const rows = ["stop\tpart\tsection\ttag\tname\tgoes to\tpage y\tin view\tcovered\tpixels that change\tring"];
  const faults = [];
  let before = null;
  let stops = 0;
  for (; stops < MAX_STOPS; stops += 1) {
    await page.keyboard.press("Tab");
    await calm(page);
    await page.waitForTimeout(200);
    const stop = await focused(page);
    if (!stop) { rows.push("(the focus left the page here)"); break; }
    if (stop.seenBefore) { rows.push(`(back at "${stop.name}")`); break; }
    const id = `${size}-${String(stops + 1).padStart(3, "0")}`;
    const pixels = stop.inView ? await ringPixels(page, stop, id) : null;
    rows.push([stops + 1, stop.part, stop.section, stop.tag, stop.name, shown(stop.href), stop.pageY, stop.inView ? "yes" : "NO", stop.covered ? "COVERED" : "no", pixels ?? "-", stop.ring].join("\t"));
    const label = `stop ${stops + 1} ${stop.tag} "${stop.name}"`;
    if (!stop.name) faults.push(`${label}: no name`);
    if (!stop.inView) faults.push(`${label}: not in view`);
    if (stop.covered) faults.push(`${label}: covered`);
    if (pixels === 0) faults.push(`${label}: nothing changes on focus`);
    if (before && before.part === stop.part && stop.pageY < before.pageY - 200) faults.push(`${label}: jumps up from y ${before.pageY} to ${stop.pageY}`);
    before = stop;
  }
  await save(`keyboard-${size}.tsv`, rows);
  say(`keyboard walk at ${size}: ${stops} stops${stops === MAX_STOPS ? " (stopped at the limit)" : ""}; ${faults.length ? `to look at: ${faults.join("; ")}` : "each stop named, in view, not covered, and its focus shows"}`);
}

for (const size of [DESK, PHONE]) {
  await reading(`keyboard walk at ${size}`, async () => {
    const { page, close } = await open(HOME, size);
    await scrollThrough(page);
    await walk(page, size);
    await close();
  });
  await reading(`skip link at ${size}`, async () => {
    const { page, close } = await open(HOME, size);
    await page.keyboard.press("Tab");
    await page.waitForTimeout(400);
    const first = await focused(page);
    await page.screenshot({ path: `${OUT}/skip-link-${size}.png` });
    await page.keyboard.press("Enter");
    await page.waitForTimeout(400);
    const at = await page.evaluate(() => location.hash);
    await page.keyboard.press("Tab");
    await page.waitForTimeout(400);
    const next = await focused(page);
    say(`skip link at ${size}: first stop "${first?.name}", in view ${first?.inView}; Enter goes to ${at || "nowhere"}; the next stop is in <${next?.part}>: "${next?.name}"`);
    await close();
  });
}

await reading("menu on the phone, by keyboard", async () => {
  const opened = async () => {
    const at = await open(HOME, PHONE);
    const button = at.page.locator('header button[aria-expanded], header button[aria-haspopup="dialog"]').filter({ visible: true }).first();
    await button.focus();
    await at.page.keyboard.press("Enter");
    await at.page.waitForTimeout(700);
    return at;
  };
  const state = (page) => page.evaluate(() => {
    const expanded = document.querySelector("header button[aria-expanded]")?.getAttribute("aria-expanded") ?? "not used";
    const dialogs = [...document.querySelectorAll("dialog, [role=dialog]")].filter((el) => el.checkVisibility({ visibilityProperty: true })).length;
    return `aria-expanded ${expanded}, dialogs shown ${dialogs}`;
  });
  const first = await opened();
  await first.page.screenshot({ path: `${OUT}/menu-open-${PHONE}.png` });
  const names = [];
  for (let i = 0; i < 30; i += 1) {
    const stop = await focused(first.page);
    if (stop?.seenBefore) break;
    names.push(stop ? `${stop.name} <${stop.part}>${stop.covered ? " (COVERED)" : ""}${stop.inView ? "" : " (NOT IN VIEW)"}` : "(page)");
    await first.page.keyboard.press("Tab");
    await first.page.waitForTimeout(150);
  }
  say(`menu at ${PHONE}: after Enter ${await state(first.page)}; the focus goes ${names.join(" > ")}`);
  await first.close();
  // Escape from inside a menu opened afresh, one stop in.
  const second = await opened();
  await second.page.keyboard.press("Tab");
  await second.page.keyboard.press("Escape");
  await second.page.waitForTimeout(700);
  const back = await second.page.evaluate(() => document.activeElement?.getAttribute("aria-label") || document.activeElement?.innerText?.slice(0, 40) || document.activeElement?.tagName);
  say(`menu at ${PHONE}: after Escape ${await state(second.page)}, focus on "${back}"`);
  await second.close();
});

await reading("questions and other parts that open, by keyboard", async () => {
  const { page, close } = await open(HOME, DESK);
  await scrollThrough(page);
  const buttons = page.locator("main button[aria-expanded], main summary").filter({ visible: true });
  const results = [];
  for (let i = 0; i < (await buttons.count()); i += 1) {
    const one = buttons.nth(i);
    const state = () => one.evaluate((el) => (el.tagName === "SUMMARY" ? String(el.parentElement.open) : el.getAttribute("aria-expanded")));
    const name = (await one.innerText()).replace(/\s+/g, " ").slice(0, 60);
    const start = await state();
    await one.focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(350);
    const after = await state();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(350);
    results.push(`"${name}" ${start} > ${after} > ${await state()}`);
  }
  say(`parts that open, by keyboard: ${results.length ? results.join("; ") : "none on this page"}`);
  await close();
});

await reading("accessibility tree of the home page", async () => {
  for (const size of [DESK, PHONE]) {
    const { page, close } = await open(HOME, size);
    await scrollThrough(page);
    const leftOut = (await page.locator("a[href]").evaluateAll((all) => all.map((a) => a.href))).map((href) => shown(href) === LEFT_OUT);
    await page.evaluate(({ marks, name }) => [...document.querySelectorAll("a[href]")].forEach((a, i) => marks[i] && a.setAttribute("aria-label", name)), { marks: leftOut, name: LEFT_OUT });
    const tree = await page.locator("body").ariaSnapshot();
    await save(`accessibility-tree-${size}.txt`, tree.replace(/https?:\/\/[^\s"]+/g, (href) => shown(href)));
    if (size === DESK) {
      const outline = await page.evaluate(() => ({
        headings: [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].filter((el) => el.checkVisibility({ visibilityProperty: true })).map((el) => `${el.tagName} ${el.innerText.replace(/\s+/g, " ").slice(0, 80)}`),
        landmarks: [...document.querySelectorAll("header, nav, main, footer, aside, form, [role=region], section[aria-label], section[aria-labelledby]")].filter((el) => el.checkVisibility({ visibilityProperty: true })).map((el) => `${el.tagName.toLowerCase()} ${el.getAttribute("aria-label") ?? ""}`.trim()),
      }));
      await save("headings.txt", outline.headings);
      const skipped = outline.headings.filter((line, i, all) => i && Number(line[1]) > Number(all[i - 1][1]) + 1);
      say(`headings: ${outline.headings.length}, h1 ${outline.headings.filter((line) => line.startsWith("H1")).length}, levels skipped before: ${skipped.join(" | ") || "none"}; landmarks: ${outline.landmarks.join(", ")}`);
    }
    await close();
  }
});

await reading("reduced motion", async () => {
  // Read before any scrolling: what waits for an entrance that never comes would be missing here.
  const look = () => {
    const seenThrough = (el) => { let o = 1; for (let e = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity); return o; };
    const texts = [...document.querySelectorAll("h1, h2, h3, h4, p, li, dt, dd, label, button, a")].filter((el) => el.innerText?.trim() && el.checkVisibility({ visibilityProperty: true }) && el.getBoundingClientRect().width > 1);
    const running = document.getAnimations().filter((a) => a.playState === "running");
    return {
      unseen: texts.filter((el) => seenThrough(el) < 0.1).map((el) => el.innerText.replace(/\s+/g, " ").slice(0, 40)),
      endless: running.filter((a) => a.effect?.getTiming().iterations === Infinity).map((a) => a.animationName ?? a.transitionProperty ?? "script"),
      running: running.length,
      smooth: getComputedStyle(document.documentElement).scrollBehavior,
      videos: [...document.querySelectorAll("video")].filter((v) => !v.paused).length,
    };
  };
  for (const [size, motion] of [[PHONE, "reduce"], [DESK, "reduce"], [DESK, "no-preference"]]) {
    const { page, close } = await open(HOME, size, motion);
    await page.waitForTimeout(1500);
    const seen = await page.evaluate(look);
    if (motion === "reduce") await page.screenshot({ path: `${OUT}/reduced-motion-${size}.jpg`, type: "jpeg", quality: 70, fullPage: true });
    say(`motion ${motion} at ${size}, before scrolling: text not yet drawn ${seen.unseen.length}${seen.unseen.length ? ` (${[...new Set(seen.unseen)].slice(0, 6).join(" | ")})` : ""}; animations running ${seen.running}, endless ${seen.endless.length}${seen.endless.length ? ` (${[...new Set(seen.endless)].join(", ")})` : ""}; videos playing ${seen.videos}; scrolling ${seen.smooth}`);
    await close();
  }
});

await reading("the form, without sending", async () => {
  for (const size of [DESK, PHONE]) {
    const { page, close } = await open(HOME, size);
    await scrollThrough(page);
    const form = page.locator("main form").last();
    await form.scrollIntoViewIfNeeded();
    await page.waitForTimeout(SETTLE_MS);
    await form.screenshot({ path: `${OUT}/form-${size}-empty.png` });
    const facts = await form.evaluate((el) => ({
      method: el.getAttribute("method") ?? "none", action: el.getAttribute("action") ?? "none", valid: el.checkValidity(),
      status: [...el.querySelectorAll("[role=status], [role=alert], [aria-live]")].map((s) => s.getAttribute("role") ?? "live").join(", ") || "none",
      fields: [...el.elements].map((f) => [f.tagName.toLowerCase(), f.type, f.name || "-", f.labels?.[0]?.innerText.replace(/\s+/g, " ") || "NO LABEL", f.required ? "required" : "optional", f.autocomplete || "no autocomplete", f.closest("[aria-hidden=true]") ? "hidden from people" : "shown", f.disabled ? "disabled" : "enabled", f.type === "submit" ? "" : ["checkbox", "radio"].includes(f.type) ? (f.checked ? "ticked" : "not ticked") : f.value ? "HAS A VALUE" : "empty", f.validationMessage ?? "", `${Math.round(f.getBoundingClientRect().height)} px high, text ${getComputedStyle(f).fontSize}`].join("\t")),
    }));
    if (size === DESK) await save("form.tsv", ["tag\ttype\tname\tlabel\trequired\tautocomplete\tfor people\tstate\tvalue\twhat the browser would say\tsize", ...facts.fields]);
    const fields = form.locator("input:visible, textarea:visible, select:visible, button:visible");
    if (size === DESK) {
      for (let i = 0; i < (await fields.count()); i += 1) {
        const field = fields.nth(i);
        if (await field.evaluate((el) => Boolean(el.closest("[aria-hidden=true]")))) continue;
        await field.focus();
        await page.waitForTimeout(250);
        await form.screenshot({ path: `${OUT}/form-${size}-focus-${i + 1}.png` });
      }
    }
    // The browser's own check of an empty form. It raises no submit and sends nothing.
    await form.evaluate((el) => el.reportValidity());
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/form-${size}-checked-empty.png` });
    const typed = await form.evaluate((el) => [...el.elements].filter((f) => "defaultValue" in f && f.value !== f.defaultValue).length);
    say(`form at ${size}: ${facts.fields.length} controls, method ${facts.method}, action ${facts.action}; empty it is ${facts.valid ? "VALID" : "not valid, so the browser holds it back"}; places that speak: ${facts.status}; fields filled by this script ${typed}`);
    await close();
  }
});

const found = new Map(); // address -> the pages it stands on
const ids = new Map();
const pages = ["page\tsize\tstatus\twider than the screen\tparts past the edge\ttargets under 24 px\ttext under 12 px\tpictures not drawn\tpage errors\tanswers of 400 and over"];
const axeRows = ["page\tsize\timpact\trule\twhat\thow many\tfirst place\tmore"];
for (const url of urls) {
  for (const size of [PHONE, DESK]) {
    await reading(`${pathOf(url)} at ${size}`, async () => {
      const { page, seen, status, close } = await open(url, size);
      await scrollThrough(page);
      await page.waitForTimeout(400);
      const facts = await page.evaluate((min) => {
        const root = document.documentElement;
        const visible = [...document.querySelectorAll("body *")].filter((el) => el.checkVisibility({ visibilityProperty: true }) && !el.closest("[aria-hidden=true]"));
        const past = visible.filter((el) => { const b = el.getBoundingClientRect(); return b.width && b.right > root.clientWidth + 1 && b.left < root.clientWidth; }).map((el) => el.tagName.toLowerCase() + (el.id ? `#${el.id}` : ""));
        const inLine = (el) => getComputedStyle(el).display === "inline" && /[a-z]/i.test([...el.parentElement.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(""));
        const small = visible.filter((el) => el.matches("a, button, input, select, textarea")).filter((el) => { const b = el.getBoundingClientRect(); return b.width > 1 && (b.width < min || b.height < min) && !inLine(el); }).map((el) => { const b = el.getBoundingClientRect(); return `"${(el.innerText || el.getAttribute("aria-label") || el.name || "").replace(/\s+/g, " ").slice(0, 30)}" ${Math.round(b.width)}x${Math.round(b.height)}`; });
        const tiny = visible.filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 12).map((el) => `"${el.innerText?.replace(/\s+/g, " ").slice(0, 24)}" ${getComputedStyle(el).fontSize}`);
        return {
          wide: root.scrollWidth - root.clientWidth, past: [...new Set(past)].slice(0, 6), small, tiny,
          blank: [...document.images].filter((img) => img.checkVisibility({ visibilityProperty: true }) && img.complete && !img.naturalWidth).length,
          links: [...document.querySelectorAll("a[href]")].map((a) => a.href), ids: [...document.querySelectorAll("[id]")].map((el) => el.id),
        };
      }, MIN_TARGET);
      const list = (all) => (all.length ? `${all.length}: ${[...new Set(all)].slice(0, 5).join(", ")}` : "0");
      pages.push([pathOf(url), size, status, facts.wide > 0 ? `BY ${facts.wide} px` : "no", facts.past.join(", ") || "none", list(facts.small), list(facts.tiny), facts.blank, list(seen.errors), list(seen.bad)].join("\t"));
      for (const href of facts.links) found.set(href, (found.get(href) ?? new Set()).add(pathOf(url)));
      ids.set(new URL(url).pathname, new Set(facts.ids));
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      for (const v of axe.violations) axeRows.push([pathOf(url), size, v.impact, v.id, v.help, v.nodes.length, v.nodes[0].target.join(" ").slice(0, 120), (v.nodes[0].any[0]?.message ?? "").slice(0, 160)].join("\t"));
      await close();
    });
  }
}
await save("pages.tsv", pages);
await save("axe.tsv", axeRows);
say(`pages read at 390 and 1440: ${pages.length - 1} of ${urls.length * 2}; axe findings: ${axeRows.length - 1}`);

await reading("links", async () => {
  const called = ["status\tends at\taddress\tstands on"];
  const notCalled = new Map();
  const faults = [];
  const answers = new Map();
  for (const [href, on] of [...found].sort()) {
    const where = on.size > 3 ? `${on.size} pages` : [...on].join(", ");
    if (!/^https?:/.test(href) || !OURS.includes(new URL(href).host)) {
      const label = shown(href);
      notCalled.set(label, (notCalled.get(label) ?? 0) + 1);
      continue;
    }
    const url = new URL(href);
    const hash = decodeURIComponent(url.hash.slice(1));
    url.hash = "";
    if (!answers.has(url.href)) {
      const hops = [];
      let next = url.href;
      for (let i = 0; i < 4 && next; i += 1) {
        if (!OURS.includes(new URL(next).host)) { hops.push("then outside"); break; }
        const answer = await fetch(next, { redirect: "manual", headers: { "user-agent": LINK_AGENT }, signal: AbortSignal.timeout(20_000) }).catch((error) => ({ status: `no answer (${error.name})`, headers: new Headers() }));
        hops.push(answer.status);
        await answer.body?.cancel?.();
        const to = answer.headers.get("location");
        next = to ? new URL(to, next).href : "";
        if (next) url.end = shown(next);
      }
      answers.set(url.href, { hops, end: url.end ?? "" });
    }
    const { hops, end } = answers.get(url.href);
    const anchors = url.host === new URL(HOME).host ? ids.get(url.pathname) : null;
    const lost = hash && anchors && !anchors.has(hash) ? ` NO #${hash} THERE` : "";
    called.push([hops.join(" > ") + lost, end, shown(href), where].join("\t"));
    if (hops.at(-1) !== 200 || lost) faults.push(`${shown(href)} ${hops.join(" > ")}${lost}`);
  }
  await save("links.tsv", called);
  await save("links-not-called.tsv", ["host or kind\taddresses", ...[...notCalled].sort().map((row) => row.join("\t"))]);
  say(`links: ${called.length - 1} addresses on our own sites called, ${faults.length ? `not good: ${faults.join("; ")}` : "all end in 200 and land"}; not called: ${[...notCalled.values()].reduce((a, b) => a + b, 0)} addresses (${[...notCalled.keys()].sort().join(", ")})`);
});

for (const size of [PHONE, 768, DESK]) {
  await reading(`the home page screen by screen at ${size}`, async () => {
    const { page, close } = await open(HOME, size, "no-preference");
    const frames = [];
    for (let i = 0; i < 40; i += 1) {
      await page.waitForTimeout(SETTLE_MS);
      const shot = await page.screenshot({ type: "jpeg", quality: 72, path: `${OUT}/frames/${size}-${String(i + 1).padStart(2, "0")}.jpg` });
      frames.push(shot.toString("base64"));
      const isLast = await page.evaluate(() => {
        const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        scrollBy({ top: innerHeight * 0.88, behavior: "instant" });
        return bottom;
      });
      if (isLast) break;
    }
    await close();
    const width = { [PHONE]: 300, 768: 400, [DESK]: 640 }[size];
    const sheet = await browser.newPage({ viewport: { width: size === DESK ? 1980 : 1900, height: 800 } });
    await sheet.setContent(`<body style="margin:8px;background:#888;display:flex;flex-wrap:wrap;gap:8px;align-items:start">${frames.map((data) => `<img style="width:${width}px" src="data:image/jpeg;base64,${data}">`).join("")}</body>`);
    await sheet.waitForTimeout(500);
    await sheet.screenshot({ path: `${OUT}/sheet-${size}.jpg`, type: "jpeg", quality: 80, fullPage: true });
    await sheet.close();
    say(`home page screen by screen at ${size}: ${frames.length} pictures`);
  });
}

const agent = await browser.newPage().then((page) => page.evaluate(() => navigator.userAgent));
await browser.close();
const stopped = Object.entries(counts.stopped).map(([kind, n]) => `${kind} x${n}`).join(", ") || "none";
say(`requests that send: answered ${counts.answered}; stopped before they left: ${stopped}; form submits tried ${counts.submitted}`);
say(`other hosts the pages asked: ${[...counts.elsewhere].sort().join(", ") || "none"}`);
say(`the browser calls itself "${agent}"`);
say(failed.length ? `READINGS THAT FAILED (${failed.length}):\n  ${failed.join("\n  ")}` : "readings that failed: none");
