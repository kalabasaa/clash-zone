// Converts every image in public/assets/structures (recursively) to .webp
//
// Setup:   npm install --save-dev sharp
// Run:     node convert-to-webp.mjs            (keeps the originals)
//          node convert-to-webp.mjs --delete   (removes originals after converting)
//
// Place this file in your ClashZone project root.

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TARGET_DIR = path.join(__dirname, "public", "assets", "structures");
const EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".gif", ".bmp", ".tiff", ".tif"]);
const QUALITY = 85;
const DELETE_ORIGINALS = process.argv.includes("--delete");

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

async function main() {
  let converted = 0;
  let failed = 0;

  for await (const file of walk(TARGET_DIR)) {
    const ext = path.extname(file).toLowerCase();
    if (!EXTENSIONS.has(ext)) continue;

    const output = file.slice(0, -ext.length) + ".webp";
    try {
      // PNGs with transparency are preserved; animated GIFs stay animated
      await sharp(file, { animated: ext === ".gif" })
        .webp({ quality: QUALITY })
        .toFile(output);
      if (DELETE_ORIGINALS) await fs.unlink(file);
      converted++;
      console.log(`✔ ${path.relative(TARGET_DIR, file)} -> ${path.basename(output)}`);
    } catch (err) {
      failed++;
      console.error(`✘ ${file}: ${err.message}`);
    }
  }

  console.log(`\nDone. Converted: ${converted}, failed: ${failed}.`);
  if (!DELETE_ORIGINALS && converted) {
    console.log("Originals were kept. Re-run with --delete to remove them.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
