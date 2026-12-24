// The rules in DESIGN.md that a machine can hold. Reads the source and the build, so
// run it after `npm run build`. Lists every break at once. Run: npm run check:design
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";

const problems = [];
const check = (ok, message) => ok || problems.push(message);
const read = (path) => (existsSync(path) ? readFileSync(path, "utf8") : "");
const files = (dir) => (existsSync(dir) ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => join(d.parentPath, d.name)) : []);
const count = (text, re) => [...text.matchAll(re)].length;

const HOME = ".next/server/app/index.html";
const PARTS = ".next/server/app/design.html"; // the component page
const LOST = ".next/server/app/_not-found.html";
const pages = Object.fromEntries([HOME, PARTS, LOST].map((path) => [path, read(path)]));
for (const [path, html] of Object.entries(pages)) check(html, `${path}: not built`);

// Parts that pages not rebuilt yet still draw with: they keep their faces and their own width.
const SHARED = new Set(["split-stage.tsx", "screen-story.tsx"]);
const sources = [...["components/site", "components/ui", "app/design", "app/api/contact"].flatMap(files), "lib/email.ts", "app/layout.tsx", "app/page.tsx", "app/not-found.tsx"].filter((path) => /\.tsx?$/.test(path));
const code = (path) => read(path).replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "$1");

/* ---- Apostrophes: ’ (U+2019), never ', in anything a person or a machine reads ---- */

const decode = (text) => text.replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const jsonLd = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
const strings = (value) => (typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(strings) : []);
function visibleText(html) {
  const data = [...html.matchAll(jsonLd)].flatMap(([, json]) => strings(JSON.parse(json)));
  const markup = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const attributes = [...markup.matchAll(/\s(?:content|alt|aria-label|placeholder|title)="([^"]*)"/g)].map((m) => m[1]);
  const text = markup.replace(/<[^>]*>/g, "\n").split("\n");
  return [...data, ...attributes, ...text].map(decode);
}
const straight = (path, lines) => lines.filter((line) => line.includes("'")).forEach((line) => problems.push(`${path}: straight apostrophe in "${line.trim().slice(0, 90)}"`));
for (const [path, html] of Object.entries(pages)) straight(path, visibleText(html));
for (const path of ["public/llms.txt", "app/opengraph-image.alt.txt", "app/twitter-image.alt.txt"]) straight(path, read(path).split("\n"));
// What the build does not print: words that show only after a press or an error, and the emails.
for (const path of sources) straight(path, code(path).split("\n").filter((line) => /&apos;|[A-Za-z]'(?:s|t|re|n|ll|ve|d|m)\b/.test(line)).map(decode));

/* ---- Type: Manrope, from our own domain ---- */

for (const path of files("app").filter((path) => /\.tsx?$/.test(path))) check(!read(path).includes("next/font/google"), `${path}: loads a font from Google at build time`);
for (const path of sources.filter((path) => !SHARED.has(basename(path)))) {
  check(!/\bfont-(?:display|mono)\b/.test(code(path)), `${path}: sets type in an older face`);
  check(!/max-w-\[1\d{3}px\]/.test(code(path)), `${path}: has a page width of its own (use wrap)`);
}
for (const [path, html] of Object.entries(pages)) {
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]);
  const fonts = links.filter((link) => /rel="preload"/.test(link) && /as="font"/.test(link));
  if (path !== LOST) check(fonts.length === 1, `${path}: preloads ${fonts.length} fonts, not one`); // Next preloads none on its not-found page
  const outside = links.filter((link) => /rel="(?:stylesheet|preload|preconnect|dns-prefetch|modulepreload)"/.test(link) && /href="(?:https?:)?\/\//.test(link));
  check(outside.length === 0, `${path}: asks another host for ${outside.join(" ")}`);
  for (const [, file] of html.matchAll(/\ssrc(?:set)?="((?:https?:)?\/\/[^"]+)"/gi)) problems.push(`${path}: asks another host for ${file}`);
}
const built = files(".next/static").filter((path) => path.endsWith(".css"));
for (const path of built) check(!/url\(["']?(?:https?:)?\/\//.test(read(path)), `${path}: a stylesheet asks another host for a file`);

/* ---- Colour: WCAG 2.2 AA, worked out from the tokens ---- */

const css = read("app/globals.css").replace(/\/\*[\s\S]*?\*\//g, "");
const token = (name) => css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, "i"))?.[1];
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};
const TEXT = 4.5;
const EDGE = 3; // the edge of a control, and a focus ring
const PAIRS = [
  ...["ink", "ink-2", "ember-deep"].flatMap((text) => ["paper", "paper-2", "field"].map((ground) => [text, ground, TEXT])),
  ...["ember", "ember-lit", "window-1", "window-2", "window-3"].map((ground) => ["ink", ground, TEXT]),
  ...["night-text", "night-text-2", "ember-lit"].flatMap((text) => ["night", "night-2"].map((ground) => [text, ground, TEXT])),
  ...["paper", "paper-2", "field"].map((ground) => ["edge", ground, EDGE]),
  ["night-edge", "night", EDGE],
];
for (const [front, back, least] of PAIRS) {
  const [a, b] = [token(front), token(back)];
  if (!a || !b) problems.push(`app/globals.css: no --color-${a ? back : front} token`);
  else check(contrast(a, b) >= least, `app/globals.css: ${front} on ${back} is ${contrast(a, b).toFixed(2)}:1, under ${least}:1`);
}

/* ---- Motion: transform and opacity, and nothing moves under reduced motion ---- */

// Every declaration in the stylesheet with the rules it sits in.
function declarations(source) {
  const found = [];
  const open = [];
  for (const [, text, end] of source.matchAll(/([^{};]*)([{};])/g)) {
    const words = text.trim().replace(/\s+/g, " ");
    if (end === "{") open.push(words);
    if (end !== "{" && /^[\w-]+\s*:/.test(words)) found.push({ inside: open.join(" "), property: words.split(":")[0].trim(), value: words.slice(words.indexOf(":") + 1).trim() });
    if (end === "}") open.pop();
  }
  return found;
}
check(declarations(css).some(({ inside, property, value }) => /\.bg-night\b/.test(inside) && property === "--quiet" && value === "var(--color-night-text-2)"), "app/globals.css: quiet text on night is not night-text-2, the colour held to AA above");
const MOVES = /\b(?:all|transform|translate|scale|rotate|left|right|top|bottom|width|height|margin|padding|inset|clip-path)\b/;
const DRAWN = ["seam-draw"]; // the older stage draws its line
for (const { inside, property, value } of declarations(css)) {
  const where = `app/globals.css: "${property}: ${value}" in ${inside}`;
  const still = inside.includes("prefers-reduced-motion: no-preference");
  if (inside.includes("@keyframes")) check(["transform", "opacity"].includes(property) || DRAWN.some((name) => inside.endsWith(`${name} from`) || inside.endsWith(`${name} to`)), `${where}: animates more than transform and opacity`);
  else if (/^animation/.test(property)) check(still || value === "none", `${where}: runs under reduced motion`);
  else if (/^transition/.test(property) && MOVES.test(value)) check(still, `${where}: moves under reduced motion`);
  else if (["transform", "translate", "scale", "rotate"].includes(property) && /:hover|:active|:focus|\[data-beat/.test(inside)) check(still || value === "none", `${where}: moves under reduced motion`);
}
const MOVING = /(?<!motion-safe:)(?<![\w-])(?:transition-all|transition-transform|transition-\[[^\]]*(?:transform|translate|scale|width|height|top|left|right|bottom)|transition(?=[\s"'`])|animate-)/;
for (const path of sources)
  for (const line of code(path).split("\n").filter((line) => line.includes("className") && !line.includes("motion-reduce:transition-none"))) check(!MOVING.test(line), `${path}: moves under reduced motion (say motion-safe:): ${line.trim().slice(0, 90)}`);

/* ---- The pages: labels that resolve, pictures that hold their place, a page nobody finds ---- */

for (const [path, html] of Object.entries(pages)) {
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/g, "");
  const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const twice = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  check(twice.length === 0, `${path}: ids used twice: ${twice.join(", ")}`);
  for (const [, attribute, value] of markup.matchAll(/\s(aria-labelledby|aria-describedby|aria-controls|for)="([^"]+)"/g))
    for (const id of value.split(" ")) check(ids.includes(id), `${path}: ${attribute}="${id}" points at nothing`);
  check(count(markup, /<h1\b/g) === 1, `${path}: ${count(markup, /<h1\b/g)} h1s, not one`);
  for (const [img] of markup.matchAll(/<img\b[^>]*>/g)) check((/\swidth="/.test(img) && /\sheight="/.test(img)) || img.includes('data-nimg="fill"'), `${path}: no width and height on ${img.slice(0, 90)}`);
}
check(/<meta name="robots" content="[^"]*noindex/.test(pages[PARTS]), `${PARTS}: can be indexed`);
check(!/href="\/design/.test(pages[HOME]), `${HOME}: links to the component page`);
check(/<title>Page not found · Matrix Social Labs<\/title>/.test(pages[LOST]), `${LOST}: does not say in its title that the page was not found`);
const robots = (html) => [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]);
const canonical = (html) => [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
check(robots(pages[LOST]).join(" + ") === "noindex", `${LOST}: its robots rules are "${robots(pages[LOST]).join(" + ")}", not one noindex`);
check(canonical(pages[LOST]).length === 0, `${LOST}: gives ${canonical(pages[LOST]).join(" + ")} as its canonical address`);
check(!robots(pages[HOME]).some((rule) => /noindex|none/.test(rule)), `${HOME}: is kept out of search`);
check(canonical(pages[HOME]).join(" + ") === "https://www.matrixsociallabs.com", `${HOME}: its canonical address is "${canonical(pages[HOME]).join(" + ")}", not itself`);
const sitemap = read(".next/server/app/sitemap.xml.body");
check(sitemap.includes("<urlset") && !sitemap.includes("/design"), "the sitemap is not built, or lists the component page");

const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
const words = (markup) => decode(markup.replace(/<[^>]*>/g, "")).trim();
// The opening tags a place in the markup stands in (React closes an empty element with "/>").
function around(markup, at) {
  const open = [];
  for (const [tag, close] of markup.slice(0, at).matchAll(/<(\/?)[a-z][^>]*>/gi)) {
    if (close) open.pop();
    else if (!tag.endsWith("/>")) open.push(tag);
  }
  return open;
}

// The hero map: our own still, in the sizes a screen needs, asked for early. Its credit (ODbL, OpenFreeMap, OpenMapTiles)
// stands once on the page, in the footer: all three names linked, seen at every width, 11 px or more, AA on its ground.
const CREDIT = "Map: OpenFreeMap © OpenMapTiles © OpenStreetMap contributors";
const SOURCES = { OpenFreeMap: "https://openfreemap.org", OpenMapTiles: "https://www.openmaptiles.org/", OpenStreetMap: "https://www.openstreetmap.org/copyright" };
const UNSEEN = /(?:^|[\s:])(?:hidden|sr-only|invisible|collapse|opacity-\S+)(?=\s|$)/;
for (const path of [HOME, PARTS]) {
  const html = pages[path];
  const map = html.match(/<section\b[^>]*data-map[\s\S]*?<\/section>/)?.[0] ?? "";
  check(map, `${path}: no map frame`);
  for (const width of [900, 1536, 960, 1920, 2880]) check(new RegExp(`/map/[\\w-]+-${width}\\.avif ${width}w`).test(map), `${path}: the map has no ${width} px file`);
  const early = [...html.matchAll(/<link\b[^>]*as="image"[^>]*>/g)].map((m) => m[0]);
  for (const [source] of map.matchAll(/<source\b[^>]*>/g)) {
    const same = early.find((link) => attribute(link, "imagesrcset") === attribute(source, "srcset") && attribute(link, "imagesizes") === attribute(source, "sizes") && attribute(link, "media") === attribute(source, "media"));
    check(same && /fetchpriority="high"/i.test(same), `${path}: the map's files for ${attribute(source, "media")} are not preloaded, or not with the same sizes`);
  }
  for (const [, file] of map.matchAll(/(\/map\/[\w.-]+)/g)) check(existsSync(`public${file}`), `public${file}: not there`);
  const lines = [...map.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(([, inside]) => words(inside));
  check(lines.includes("The events on the map are invented."), `${path}: no line of its own under the map says that its events are invented`);
  check(!/OpenFreeMap|OpenMapTiles|OpenStreetMap/i.test(map), `${path}: the hero carries the map's credit, which stands in the footer`);

  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
  const credit = [...footer.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].filter(([, inside]) => words(inside) === CREDIT);
  check(credit.length === 1, `${path}: the footer says "${CREDIT}" ${credit.length} times, not once`);
  if (credit.length !== 1) continue;
  const [[line]] = credit;
  for (const [name, href] of Object.entries(SOURCES)) check(new RegExp(`<a\\b[^>]*\\shref="${href}"[^>]*>${name}</a>`).test(line), `${path}: in the footer's credit ${name} is not a link to ${href}`);
  const tags = [...around(footer, credit[0].index), ...line.match(/<[a-z][^>]*>/g)];
  const classes = tags.map((tag) => attribute(tag, "class") ?? "").join(" ");
  check(!UNSEEN.test(classes) && !tags.some((tag) => /\s(?:hidden|aria-hidden|style)=/.test(tag)), `${path}: the footer's credit can be hidden: ${classes}`);
  // Its two colours are held to AA on night above (PAIRS and the line on quiet text).
  check((classes.match(/\bbg-\S+/g) ?? []).join() === "bg-night", `${path}: the footer's credit does not stand on night alone: ${classes}`);
  for (const [, style] of classes.matchAll(/\btext-(\S+)/g)) {
    const size = Number(css.match(new RegExp(`--text-${style.replace(/\W/g, "\\$&")}:\\s*([\\d.]+)rem`))?.[1]) * 16;
    check(["quiet", "night-text"].includes(style) || size >= 11, `${path}: the footer's credit is set in text-${style}, which is under 11 px or not a colour for night`);
  }
}

/* ---- The home page: a caption and its picture, headings, handles, the form ---- */

const home = pages[HOME].replace(/<script\b[\s\S]*?<\/script>/g, "");

// The caption beside the roster quotes what the roster shows; the still is drawn from this screen.
const quote = home.match(/See what you have in common\.<\/h3><p[^>]*>“([^”]+?)\.?”/)?.[1];
check(quote && read("components/live-phone/MatchScreen.tsx").match(/REASONS = \[(.*)\]/)?.[1].includes(`'${quote}'`), `${HOME}: the caption quotes "${quote}", which the app's roster does not show`);

// Crews, Go Live and Regulars stand under a heading named as the menu names it, not under the rules.
const menu = [...(home.match(/<nav aria-label="Main"[\s\S]*?<\/nav>/)?.[0] ?? "").matchAll(/<a\b[\s\S]*?<\/a>/g)].map(([link]) => words(link));
const headings = [...home.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map(([, level, inside]) => ({ level, text: words(inside) }));
for (const title of ["Crews", "Go Live", "Regulars"]) {
  const at = headings.findIndex(({ text }) => text === title);
  const over = headings.slice(0, at).findLast(({ level }) => level === "2")?.text;
  check(at > 0 && menu.includes(over), `${HOME}: the heading over ${title} is "${over}", not one of the menu's (${menu.join(", ")})`);
}

// Two Instagram pictures look the same: the handle beside each says which is which, and is in the link's name.
check(count(home, /href="https:\/\/www\.instagram\.com\/[^/"]+\/"/g) === 2, `${HOME}: not two Instagram links`);
for (const [path, html] of Object.entries(pages))
  for (const [link, handle] of html.matchAll(/<a\b[^>]*href="https:\/\/www\.instagram\.com\/([^/"]+)\/"[\s\S]*?<\/a>/g))
    check(words(link) === handle && attribute(link, "aria-label")?.includes(handle), `${path}: the Instagram link does not show ${handle}`);

const form = home.match(/<form\b[\s\S]*?<\/form>/)?.[0] ?? "";
check(/^<form\b[^>]*><p\b[^>]*>All three fields are required\.<\/p>/.test(form), `${HOME}: the form does not start by saying which fields are required`);
check(count(form, /\srequired=""/g) === 3, `${HOME}: ${count(form, /\srequired=""/g)} fields are required, not three`);
const bare = home.match(/<noscript>([\s\S]*?)<\/noscript><form\b/)?.[1] ?? "";
check(bare.includes("noscript + form{display:none}"), `${HOME}: without a script the form still shows, and cannot send`);
check(words(bare.replace(/<style\b[\s\S]*?<\/style>/, "")) === "This form needs JavaScript. Without it, write to contact@matrixsociallabs.com." && bare.includes('href="mailto:contact@matrixsociallabs.com"'), `${HOME}: without a script nothing says that the form needs one, with the address`);

// A message is sent from the home page only: the design page shows the form's parts and sends nothing.
const posts = (html) => html.includes('\\"ContactForm\\"'); // the one component that posts to /api/contact, as a built page names it
check(form && posts(pages[HOME]), `${HOME}: the form that sends a message is not there`);
check(!posts(pages[PARTS]), `${PARTS}: holds the form that sends a message`);
const parts = pages[PARTS].replace(/<script\b[\s\S]*?<\/script>/g, "");
for (const { 0: tag, index } of parts.matchAll(/<form\b[^>]*>/g))
  check(!/\saction=/.test(tag) && around(parts, index).some((outer) => /\sinert(?==|\s|>)/.test(outer)), `${PARTS}: a form there can be sent`);

if (problems.length) {
  console.error(`${problems.length} breaks of DESIGN.md:\n${problems.map((p) => `- ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`ok: ’ everywhere, Manrope only and from our domain, one page width, ${PAIRS.length} colour pairs at AA, nothing moves under reduced motion, the component page and the 404 are out of search, the map is ours and credited in the footer, a message is sent from the home page only`);
