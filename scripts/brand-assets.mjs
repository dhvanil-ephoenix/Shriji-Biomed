// Renders the traced logo (src/components/logo/paths.ts, via the trace preview
// SVG's paths) into the raster brand assets:
//   public/brand/logo.png    full lockup, transparent, 1200px wide (OG image, schema logo)
//   public/brand/mark.png    cross + rat mark, transparent, 512px square
//   src/app/icon.png         favicon (512, transparent)
//   src/app/apple-icon.png   Apple touch icon (180, white background, padded)
//
//   node scripts/trace-logo.mjs && node scripts/brand-assets.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const preview = await readFile(path.join(root, "scripts/.logo-trace-preview.svg"), "utf8");
// The preview paints a white backdrop for comparison; drop it for transparent assets.
const lockup = preview.replace(/<rect[^>]*\/>/, "");

const png = (svg, width) => sharp(Buffer.from(svg), { density: 300 }).resize({ width }).png();

await png(lockup, 1200).toFile(path.join(root, "public/brand/logo.png"));

// The mark only: keep the gradient-filled path, crop its bounding box to a square.
const markOnly = lockup.replace(/<path d="[^"]*" fill="#[0-9a-f]{6}"[^>]*\/>/g, "");
const trimmed = await sharp(Buffer.from(markOnly), { density: 300 }).png().trim().toBuffer();
// A transparent margin keeps resize ringing from drawing a hairline along the cropped edge.
const markPng = await sharp(trimmed)
  .extend({ top: 12, bottom: 12, left: 12, right: 12, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
const square = (size, background, pad) =>
  sharp(markPng)
    .flatten(background.alpha === 0 ? false : { background })
    .resize(size - pad * 2, size - pad * 2, { fit: "contain", background })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background })
    .png();

const clear = { r: 0, g: 0, b: 0, alpha: 0 };
await square(512, clear, 0).toFile(path.join(root, "public/brand/mark.png"));
await square(512, clear, 16).toFile(path.join(root, "src/app/icon.png"));
await square(180, { r: 255, g: 255, b: 255, alpha: 1 }, 18).toFile(path.join(root, "src/app/apple-icon.png"));
console.log("brand assets written");
