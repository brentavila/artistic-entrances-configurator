// Regenerates public/showroom/** from data/media-manifest.json.
// Source folder: public/Artistic Entrances (never modified).
// Usage: node scripts/process-showroom-media.mjs
// Images: {slug}-640.webp and {slug}-1280.webp (never upscaled, EXIF-rotated),
// plus {slug}-hero.webp (1600x900, <= 250 KB) when the entry has a `hero` block.
// Videos are copied as {slug}.mp4 into public/showroom/video/.
// The manifest is rewritten with the real file sizes and dimensions.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'public', 'Artistic Entrances');
const outDir = path.join(root, 'public', 'showroom');
const vidDir = path.join(outDir, 'video');
const manifestPath = path.join(root, 'data', 'media-manifest.json');
const WIDTHS = [640, 1280];
const HERO = { w: 1600, h: 900, maxBytes: 250 * 1024 };
const QUALITY = 80;

fs.mkdirSync(vidDir, { recursive: true });
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

for (const e of manifest) {
  const src = path.join(srcDir, e.source);
  if (!fs.existsSync(src)) throw new Error(`Missing source: ${e.source}`);

  if (e.kind === 'video') {
    const file = `${e.slug}.mp4`;
    fs.copyFileSync(src, path.join(vidDir, file));
    e.files = [{ file: `video/${file}`, bytes: fs.statSync(src).size }];
    console.log('video', file);
    continue;
  }

  const base = sharp(src).rotate();
  const { width: sw, height: sh } = await sharp(await base.clone().toBuffer()).metadata();
  e.source_size = { width: sw, height: sh };
  e.files = [];
  for (const w of WIDTHS) {
    const file = `${e.slug}-${w}.webp`;
    const info = await base.clone().resize({ width: Math.min(w, sw), withoutEnlargement: true })
      .webp({ quality: QUALITY }).toFile(path.join(outDir, file));
    e.files.push({ file, width: info.width, height: info.height, bytes: info.size });
  }
  e.widths = e.files.map((f) => f.width);
  e.intrinsic = { width: e.files.at(-1).width, height: e.files.at(-1).height };

  if (e.hero) {
    const cropH = Math.min(sh, Math.round((sw * HERO.h) / HERO.w));
    const top = clamp(Math.round((e.hero.focusY ?? 0.5) * sh - cropH / 2), 0, sh - cropH);
    const file = `${e.slug}-hero.webp`;
    const crop = await base.clone().extract({ left: 0, top, width: sw, height: cropH }).toBuffer();
    let q = QUALITY, buf;
    do {
      buf = await sharp(crop).resize(HERO.w, HERO.h, { kernel: 'lanczos3' }).webp({ quality: q }).toBuffer();
      q -= 5;
    } while (buf.length > HERO.maxBytes && q > 30);
    fs.writeFileSync(path.join(outDir, file), buf);
    e.heroFile = { file, width: HERO.w, height: HERO.h, bytes: buf.length, upscaledFromWidth: sw };
  }
  console.log('image', e.slug, e.widths.join('/'), e.heroFile ? `hero ${e.heroFile.bytes}` : '');
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
