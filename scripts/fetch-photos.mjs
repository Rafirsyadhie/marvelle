/**
 * Downloads the demo photographs listed in scripts/photos.txt and writes
 * optimised JPEGs to public/images. Files that already exist are skipped.
 *
 *   node scripts/fetch-photos.mjs            download what is missing
 *   node scripts/fetch-photos.mjs --force    download everything again
 *
 * List format, one per line:  <folder/name> <source id>
 * "u..." is an Unsplash photo id, "p..." is a Pexels photo id.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const force = process.argv.includes("--force");
const MAX_WIDTH = 2400;
const MAX_HEIGHT = 1800;

// One light grade for every photograph, so pictures from different
// photographers read as a single campaign: calmer colour, warmer light.
const SATURATION = 0.88;
const WARMTH = [
  [1.02, 0.01, 0],
  [0, 1, 0],
  [0, 0.02, 0.94],
];
const CONCURRENCY = 10;

const entries = fs
  .readFileSync(path.join(root, "scripts/photos.txt"), "utf8")
  .split(/\r?\n/)
  .map((line) => line.trim().split(/\s+/))
  .filter((parts) => parts.length === 2);

const sourceUrl = (id) =>
  id.startsWith("u")
    ? `https://images.unsplash.com/photo-${id.slice(1)}?w=${MAX_WIDTH}&fit=max&q=90&fm=jpg`
    : `https://images.pexels.com/photos/${id.slice(1)}/pexels-photo-${id.slice(1)}.jpeg?auto=compress&cs=tinysrgb&w=${MAX_WIDTH}`;

let failed = 0;

async function save([name, id]) {
  const file = path.join(root, "public/images", `${name}.jpg`);
  if (!force && fs.existsSync(file)) return;
  try {
    const response = await fetch(sourceUrl(id), { signal: AbortSignal.timeout(45_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const input = Buffer.from(await response.arrayBuffer());
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await sharp(input)
      .rotate()
      .resize({ width: MAX_WIDTH, height: MAX_HEIGHT, fit: "inside", withoutEnlargement: true })
      .modulate({ saturation: SATURATION })
      .recomb(WARMTH)
      .jpeg({ quality: 76, mozjpeg: true })
      .toFile(file);
  } catch (error) {
    failed += 1;
    console.error(`failed ${name} (${id}): ${error.message}`);
  }
}

const queue = [...entries];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length > 0) await save(queue.shift());
  }),
);

console.log(`${entries.length - failed} of ${entries.length} photographs ready`);
process.exitCode = failed > 0 ? 1 : 0;
