// Traces the raster logo (logo.png) into vector paths.
//
//   node scripts/trace-logo.mjs
//
// Adapted from Topgun Mortgage Advisors' trace script. The Shriji Biomed logo
// has three tones on a white background: the mark (cross + rat line art) in a
// blue -> red diagonal gradient, "SHRIJI" in red, and "BioMed" + "Serving
// Excellence" in blue. Each tone is separated into a mask at 4x resolution,
// traced with potrace, and scaled back to the PNG's own coordinates. The mark's
// gradient angle and stops are fitted to the PNG. The result is written to
// src/components/logo/paths.ts, then the SVG is rendered and compared with the
// PNG to report how closely it matches.
//
// potrace and sharp are dev dependencies used only here; nothing from them ships.
import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import potrace from "potrace";

const root = path.resolve(import.meta.dirname, "..");
const SRC = path.join(root, "logo.png");
const OUT = path.join(root, "src/components/logo/paths.ts");
const SCALE = 4;
/** Everything left of this x (PNG px) is the mark; right of it is the wordmark. */
const MARK_MAX_X = 670;

const { data: src, info } = await sharp(SRC).flatten({ background: "#ffffff" }).raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const C = info.channels;

const up = await sharp(SRC)
  .flatten({ background: "#ffffff" })
  .resize(W * SCALE, H * SCALE, { kernel: "lanczos3" })
  .raw()
  .toBuffer();
const UW = W * SCALE;
const UH = H * SCALE;

// --- Classify every pixel into a tone. ----------------------------------------
const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const inked = (r, g, b) => luma(r, g, b) < 222 || Math.max(r, g, b) - Math.min(r, g, b) > 60;
const isRed = (r, g, b) => inked(r, g, b) && r > b + 40;
const isBlue = (r, g, b) => inked(r, g, b) && b >= r;
/**
 * The rat's thin line art sits inside the cross's window. There the threshold
 * is stricter so anti-aliased halos don't thicken the lines; the cross's solid
 * strokes passing through are dark enough to survive it.
 */
const RAT = { x0: 255, x1: 505, y0: 215, y1: 364 };
const inRat = (x, y) => x >= RAT.x0 && x <= RAT.x1 && y >= RAT.y0 && y <= RAT.y1;
const LAYERS = {
  mark: { test: (r, g, b, x, y) => x < MARK_MAX_X && (inRat(x, y) ? luma(r, g, b) < 175 : inked(r, g, b)), blur: 1 },
  red: { test: (r, g, b, x) => x >= MARK_MAX_X && isRed(r, g, b), blur: 1.4 },
  blue: { test: (r, g, b, x) => x >= MARK_MAX_X && isBlue(r, g, b), blur: 1.4 },
};

/** Binary mask of one tone, smoothed so anti-aliased edges trace as clean curves. */
async function mask({ test, blur }) {
  const m = Buffer.alloc(UW * UH, 0);
  for (let p = 0; p < m.length; p++) {
    const i = p * 3;
    const x = (p % UW) / SCALE;
    const y = Math.floor(p / UW) / SCALE;
    if (test(up[i], up[i + 1], up[i + 2], x, y)) m[p] = 255;
  }
  let img = sharp(m, { raw: { width: UW, height: UH, channels: 1 } });
  if (blur) img = sharp(await img.blur(blur).extractChannel(0).raw().toBuffer(), { raw: { width: UW, height: UH, channels: 1 } });
  return img.negate().png().toBuffer();
}

function trace(png) {
  return new Promise((resolve, reject) => {
    const p = new potrace.Potrace({ threshold: 128, turdSize: 6, alphaMax: 0.9, optCurve: true, optTolerance: 0.3 });
    p.loadImage(png, (err) => (err ? reject(err) : resolve(/ d="([^"]+)"/.exec(p.getPathTag())[1])));
  });
}

/**
 * Scales potrace's absolute path back to PNG space and rewrites it with
 * relative commands at 0.1px precision. Each outline keeps an absolute `M`, so
 * the path can still be split into outlines. Deltas are taken between rounded
 * points, so rounding never accumulates.
 */
function shrink(d) {
  const tokens = d.match(/[MLC]|-?\d+(\.\d+)?/g);
  const num = (v) => String(v / 10).replace(/^(-?)0\./, "$1.");
  let out = "", last = "", cmd = "", cx = 0, cy = 0, i = 0;
  const emit = (c, vals) => {
    const body = vals.map(num).join(" ").replace(/ -/g, "-");
    if (c === last) out += body.startsWith("-") ? body : ` ${body}`;
    else out += c + body;
    last = c;
  };
  const pt = () => [Math.round((Number(tokens[i++]) / SCALE) * 10), Math.round((Number(tokens[i++]) / SCALE) * 10)];
  while (i < tokens.length) {
    if (/[MLC]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === "M") {
      [cx, cy] = pt();
      emit("M", [cx, cy]);
      cmd = "L";
    } else if (cmd === "L") {
      const [x, y] = pt();
      emit("l", [x - cx, y - cy]);
      [cx, cy] = [x, y];
    } else {
      const ps = [pt(), pt(), pt()];
      emit("c", ps.flatMap(([x, y]) => [x - cx, y - cy]));
      [cx, cy] = ps[2];
    }
  }
  return out;
}

/** Absolute bounding box of one potrace outline, in PNG pixels. */
function bbox(d) {
  const n = d.match(/-?\d+(\.\d+)?/g).map((v) => Number(v) / SCALE);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < n.length; i += 2) {
    x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
    y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
  }
  return { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, area: (x1 - x0) * (y1 - y0) };
}

const raw = Object.fromEntries(
  await Promise.all(Object.entries(LAYERS).map(async ([k, layer]) => [k, await trace(await mask(layer))])),
);
const layers = Object.fromEntries(Object.entries(raw).map(([k, d]) => [k, shrink(d)]));

// --- Fills ---------------------------------------------------------------------
/** Mean colour of the pixels a test selects. */
function mean(test) {
  let r = 0, g = 0, b = 0, n = 0;
  for (let p = 0; p < W * H; p++) {
    const i = p * C;
    if (!test(src[i], src[i + 1], src[i + 2], p % W)) continue;
    r += src[i]; g += src[i + 1]; b += src[i + 2]; n++;
  }
  return `#${[r, g, b].map((v) => Math.round(v / n).toString(16).padStart(2, "0")).join("")}`;
}

/**
 * The mark's gradient: tries angles from 0 to 90 degrees, buckets the mark's
 * pixels into bands along each direction and keeps the angle whose band means
 * explain the pixels best. Returns gradient end points in PNG space plus stops.
 */
function fitMarkGradient() {
  // Solid body, not anti-aliased edges. The blue end is muted (channel spread ~100), so the cut-off sits below it.
  const strong = (r, g, b) => Math.max(r, g, b) - Math.min(r, g, b) > 80;
  const pts = [];
  let mx0 = Infinity, my0 = Infinity, mx1 = -Infinity, my1 = -Infinity;
  for (let p = 0; p < W * H; p++) {
    const x = p % W, y = Math.floor(p / W), i = p * C;
    if (x >= MARK_MAX_X || !strong(src[i], src[i + 1], src[i + 2])) continue;
    pts.push([x, y, src[i], src[i + 1], src[i + 2]]);
    mx0 = Math.min(mx0, x); mx1 = Math.max(mx1, x); my0 = Math.min(my0, y); my1 = Math.max(my1, y);
  }
  const BANDS = 12;
  let best;
  for (let deg = 0; deg <= 90; deg += 5) {
    const a = (deg * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a);
    const proj = ([x, y]) => x * dx + y * dy;
    const corners = [[mx0, my0], [mx1, my0], [mx0, my1], [mx1, my1]].map(proj);
    const t0 = Math.min(...corners), t1 = Math.max(...corners);
    const sums = Array.from({ length: BANDS }, () => [0, 0, 0, 0]);
    const band = (pt) => Math.min(BANDS - 1, Math.floor(((proj(pt) - t0) / (t1 - t0)) * BANDS));
    for (const pt of pts) { const s = sums[band(pt)]; s[0] += pt[2]; s[1] += pt[3]; s[2] += pt[4]; s[3]++; }
    const means = sums.map((s) => (s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : null));
    let err = 0;
    for (const pt of pts) { const m = means[band(pt)]; err += Math.abs(m[0] - pt[2]) + Math.abs(m[1] - pt[3]) + Math.abs(m[2] - pt[4]); }
    if (!best || err < best.err) {
      const stops = means
        .map((m, k) => (m ? [Math.round(((k + 0.5) / BANDS) * 1000) / 1000, `#${m.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`] : null))
        .filter(Boolean);
      // Gradient line runs through the mark's centre along (dx, dy), spanning t0..t1.
      const cxm = (mx0 + mx1) / 2, cym = (my0 + my1) / 2, half = (t1 - t0) / 2;
      best = { err, deg, x1: cxm - dx * half, y1: cym - dy * half, x2: cxm + dx * half, y2: cym + dy * half, stops };
    }
  }
  const r = (v) => Math.round(v * 10) / 10;
  return { x1: r(best.x1), y1: r(best.y1), x2: r(best.x2), y2: r(best.y2), stops: best.stops, deg: best.deg };
}

const markGradient = fitMarkGradient();
const fills = {
  red: mean((r, g, b, x) => x >= MARK_MAX_X && isRed(r, g, b) && Math.max(r, g, b) - Math.min(r, g, b) > 150),
  // The blue is muted (channel spread ~110), so its "solid body" cut-off is lower than the red one.
  blue: mean((r, g, b, x) => x >= MARK_MAX_X && isBlue(r, g, b) && Math.max(r, g, b) - Math.min(r, g, b) > 90),
};

// --- Outline contours for the draw-in animation, grouped by logo part. --------
// Rows (PNG px): "SHRIJI" 42-302, "BioMed" 327-489, tagline 549-632.
function group({ x0, y0, x1, y1, cy }, layer) {
  if (layer === "mark") return x0 >= RAT.x0 && x1 <= RAT.x1 && y0 >= RAT.y0 && y1 <= RAT.y1 ? "rat" : "cross";
  if (cy < 315) return "shriji";
  if (cy < 520) return "biomed";
  return "tagline";
}
const order = {
  cross: (b) => -b.area,
  rat: (b) => b.cx,
  shriji: (b) => b.cx,
  biomed: (b) => b.cx,
  tagline: (b) => b.cx,
};
const contours = Object.entries(raw).flatMap(([layer, d]) =>
  d
    .split(/(?=M)/)
    .map((part) => ({ d: shrink(part), b: bbox(part) }))
    .map((c) => ({ ...c, g: group(c.b, layer) })),
);
// Bounding box of the mark (cross + rat): the header shows only this part of the logo.
const markBox = contours
  .filter((c) => c.g === "cross" || c.g === "rat")
  .reduce((b, { b: c }) => ({ x0: Math.min(b.x0, c.x0), y0: Math.min(b.y0, c.y0), x1: Math.max(b.x1, c.x1), y1: Math.max(b.y1, c.y1) }), { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity });
const MARK_BOX = {
  x: Math.floor(markBox.x0) - 2,
  y: Math.floor(markBox.y0) - 2,
  width: Math.ceil(markBox.x1 - markBox.x0) + 4,
  height: Math.ceil(markBox.y1 - markBox.y0) + 4,
};

for (const g of Object.keys(order)) {
  const list = contours.filter((c) => c.g === g).sort((a, b) => order[g](a.b) - order[g](b.b));
  list.forEach((c, i) => (c.i = list.length > 1 ? Math.round((i / (list.length - 1)) * 100) / 100 : 0));
}

// --- Write paths.ts -----------------------------------------------------------
const ts = `// Generated by scripts/trace-logo.mjs from logo.png. Do not edit.
// Coordinates are the PNG's own pixels (viewBox 0 0 ${W} ${H}).

export const LOGO_WIDTH = ${W};
export const LOGO_HEIGHT = ${H};

/** The mark (cross + rat) in PNG space, with 2px of air: the viewBox for the mark-only logo. */
export const MARK_BOX = ${JSON.stringify(MARK_BOX)} as const;

/** Fill layers in paint order: the mark (cross + rat), "SHRIJI", "BioMed" + tagline. */
export const layers = ${JSON.stringify(layers, null, 2)} as const;

export type LogoLayer = keyof typeof layers;

/** The mark's blue -> red gradient (PNG space, fitted at ${markGradient.deg}deg). */
export const markGradient = ${JSON.stringify({ x1: markGradient.x1, y1: markGradient.y1, x2: markGradient.x2, y2: markGradient.y2, stops: markGradient.stops })} as const;

/** Flat fills of the wordmark layers. */
export const fills = ${JSON.stringify(fills)} as const;

export type LogoPart = "cross" | "rat" | "shriji" | "biomed" | "tagline";

/** Each outline of the logo, its part, and its position (0-1) in that part's draw order. */
export const contours: { d: string; part: LogoPart; at: number }[] = ${JSON.stringify(
  contours.map((c) => ({ d: c.d, part: c.g, at: c.i })),
)};
`;
await writeFile(OUT, ts);

// --- Compare a render of the SVG with the PNG. -------------------------------
const g = markGradient;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><linearGradient id="m" gradientUnits="userSpaceOnUse" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}">${g.stops
  .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
  .join("")}</linearGradient></defs><rect width="100%" height="100%" fill="#fff"/><path d="${layers.mark}" fill="url(#m)" fill-rule="evenodd"/><path d="${layers.red}" fill="${fills.red}" fill-rule="evenodd"/><path d="${layers.blue}" fill="${fills.blue}" fill-rule="evenodd"/></svg>`;
await writeFile(path.join(root, "scripts/.logo-trace-preview.svg"), svg);
const flat = (buf) => sharp(buf).flatten({ background: "#ffffff" }).resize(W, H).removeAlpha().raw().toBuffer();
const [a, b] = await Promise.all([flat(SRC), flat(Buffer.from(svg))]);
let close = 0, ink = 0, err = 0;
for (let i = 0; i < a.length; i += 3) {
  const isInk = a[i] < 245 || a[i + 1] < 245 || a[i + 2] < 245 || b[i] < 245 || b[i + 1] < 245 || b[i + 2] < 245;
  if (!isInk) continue;
  ink++;
  const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
  err += d;
  if (d <= 40) close++;
}
const kb = (s) => (s.length / 1024).toFixed(1);
const counts = contours.reduce((m, c) => ((m[c.g] = (m[c.g] ?? 0) + 1), m), {});
console.log(
  `paths.ts: ${kb(ts)} KB (${Object.keys(layers).map((k) => `${k} ${kb(layers[k])}`).join(", ")}), ${contours.length} outlines ${JSON.stringify(counts)}\n` +
    `gradient ${markGradient.deg}deg, fills ${JSON.stringify(fills)}\n` +
    `match vs PNG (logo pixels): ${((close / ink) * 100).toFixed(1)}% within 40/255, mean error ${(err / ink).toFixed(1)}/255`,
);
