// Converts the raw PNG frames (frames-src/) into compact WebP files:
//   public/frames/        full 720x1280 frames for desktop
//   public/frames-mobile/ the picture area only (black bars cropped off), 540px wide,
//                         so phones download and hold far less in memory.
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('frames-src');
const OUT = path.resolve('public/frames');
const OUT_MOBILE = path.resolve('public/frames-mobile');

// Keep in sync with CROP in src/ScrollSequence.jsx.
const CROP = { left: 0, top: 161, width: 720, height: 958 };
const MOBILE_WIDTH = 540;

await mkdir(OUT, { recursive: true });
await mkdir(OUT_MOBILE, { recursive: true });

const files = (await readdir(SRC))
  .filter((f) => f.toLowerCase().endsWith('.png'))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

let i = 0;
for (const file of files) {
  i += 1;
  const name = `frame-${String(i).padStart(3, '0')}.webp`;
  const src = path.join(SRC, file);
  await sharp(src).webp({ quality: 82 }).toFile(path.join(OUT, name));
  await sharp(src)
    .extract(CROP)
    .resize({ width: MOBILE_WIDTH })
    .webp({ quality: 76 })
    .toFile(path.join(OUT_MOBILE, name));
}

console.log(`Wrote ${files.length} frames to public/frames and public/frames-mobile`);
