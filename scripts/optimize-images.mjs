import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('public/selection');
const OUT_DIR = path.resolve('public/selection/webp');

async function run() {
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
