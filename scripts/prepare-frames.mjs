// Converts the raw PNG frames (frames-src/) into compact WebP files in public/frames/.
// 147 MB of PNGs -> a much smaller download, which is what keeps scrubbing smooth.
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('frames-src');
const OUT = path.resolve('public/frames');

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC))
  .filter((f) => f.toLowerCase().endsWith('.png'))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

let i = 0;
for (const file of files) {
  i += 1;
  const name = `frame-${String(i).padStart(3, '0')}.webp`;
  await sharp(path.join(SRC, file)).webp({ quality: 82 }).toFile(path.join(OUT, name));
}

console.log(`Wrote ${files.length} frames to public/frames`);
