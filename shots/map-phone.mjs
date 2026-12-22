// Cuts the phone's file out of the map still that is already drawn (the [map] job's
// 2880 px picture). It asks the tile host for nothing: a crop and a resize are not a draw.
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import sharp from "sharp";

const OUT = "out-map-phone";
const master = await readFile("drawn/map-2880.png");
// All a screen under 1024 px ever shows of the square: 8% to 92% across, 16% to 80% down.
const CROP = { left: 230, top: 461, width: 2420, height: 1843 };
await mkdir(OUT, { recursive: true });
const crop = await sharp(master).extract(CROP).png().toBuffer();
const lines = [];
const views = [];
for (const width of [900, 1536]) {
  const png = await sharp(crop).resize({ width }).png().toBuffer();
  const tiles = [png];
  for (const quality of [30, 35, 40, 45]) {
    const file = `${OUT}/phone-${width}-q${quality}.avif`;
    await sharp(png).avif({ quality, effort: 9 }).toFile(file);
    lines.push(`${(await stat(file)).size}\tphone-${width}-q${quality}.avif`);
    tiles.push(await sharp(file).png().toBuffer());
  }
  const { height } = await sharp(png).metadata();
  lines.push(`${width} x ${height}`);
  // The same detail out of the PNG and of each quality, one under the other.
  const detail = { left: Math.round(width * 0.2), top: Math.round(height * 0.12), width: Math.round(width * 0.62), height: Math.round(height * 0.34) };
  const parts = await Promise.all(tiles.map((tile) => sharp(tile).extract(detail).toBuffer()));
  views.push([width, detail, parts]);
}
for (const [width, detail, parts] of views)
  await sharp({ create: { width: detail.width, height: detail.height * parts.length, channels: 3, background: "#000" } })
    .composite(parts.map((input, i) => ({ input, left: 0, top: i * detail.height })))
    .png()
    .toFile(`${OUT}/quality-${width}-png-30-35-40-45.png`);
await writeFile(`${OUT}/report.txt`, lines.join("\n") + "\n");
console.log(lines.join("\n"));
