import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('public/selection');
const OUT_DIR = path.resolve('public/selection/webp');

// Keep the original JPEG for the lightbox and as a hard size ceiling.
async function compressPhoto(source, destination, width, budget) {
  const original = await fs.readFile(source);
  const limit = Math.min(original.length - 1, budget);
  const photo = sharp(original).rotate().resize({ width, withoutEnlargement: true });
  for (let quality = 76; quality >= 32; quality -= 4) {
    const output = await photo.clone().webp({ quality, effort: 5 }).toBuffer();
    if (output.length <= limit) {
      await fs.writeFile(destination, output);
      return output.length;
    }
  }
  throw new Error(`Cannot meet WebP budget for ${source}`);
}

async function optimizeFactoryPhotos() {
  const dir = path.resolve('public/img/workshop');
  const files = (await fs.readdir(dir)).filter(file => file.endsWith('.jpg'));
  let desktop = 0;
  let mobile = 0;
  for (const file of files) {
    const source = path.join(dir, file);
    const stem = source.slice(0, -4);
    desktop += await compressPhoto(source, stem + '.webp', 880, 120000);
    mobile += await compressPhoto(source, stem + '-sm.webp', 480, 40000);
  }
  if (desktop > 800000) throw new Error("Workshop WebP total exceeds 800 KB");
  const poster = await compressPhoto('public/img/hero-poster.jpg', 'public/img/hero-poster.webp', 1600, 125000);
  console.log(`[images] ${files.length} photos, bytes: desktop ${desktop}, mobile ${mobile}, hero ${poster}`);
}

async function run() {
  await optimizeFactoryPhotos();
  await fs.mkdir(OUT_DIR, { recursive: true });
  const entries = await fs.readdir(SRC_DIR, { withFileTypes: true });
  let converted = 0;
  let skipped = 0;

  for (const entry of entries) {
    if (!entry.isFile() || !/\.(jpe?g|png)$/i.test(entry.name)) continue;
    const srcPath = path.join(SRC_DIR, entry.name);
    const outName = entry.name.replace(/\.(jpe?g|png)$/i, '.webp');
    const outPath = path.join(OUT_DIR, outName);

    try {
      const [srcStat, outStat] = await Promise.all([
        fs.stat(srcPath),
        fs.stat(outPath).catch(() => null),
      ]);
      if (outStat && outStat.mtimeMs >= srcStat.mtimeMs && outStat.size > 0) {
        skipped++;
        continue;
      }
      await sharp(srcPath)
        .rotate()
        .resize({ width: 720, withoutEnlargement: true })
        .webp({ quality: 80, effort: 4 })
        .toFile(outPath);
      converted++;
    } catch (err) {
      console.warn(`[optimize-images] Skipped ${entry.name}:`, err.message);
    }
  }
  console.log(`[optimize-images] Done: ${converted} converted, ${skipped} up-to-date.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
