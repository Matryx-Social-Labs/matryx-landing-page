// Copies maplibre-gl's worker into public/live-phone/ (see components/live-phone/mapWorker.ts).
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const from = join(dirname(require.resolve("maplibre-gl/package.json")), "dist", "maplibre-gl-worker.mjs");
mkdirSync(join(root, "public", "live-phone"), { recursive: true });
copyFileSync(from, join(root, "public", "live-phone", "maplibre-gl-worker.mjs"));
