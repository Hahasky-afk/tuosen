import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('public/selection');
const OUT_DIR = path.resolve('public/selection/webp');
const WORKSHOP_DIR = path.resolve('public/img/workshop');
const HERO_SRC = path.resolve('public/img/hero-poster.jpg');
const HERO_DESKTOP = path.resolve('public/img/hero-poster.webp');
const HERO_MOBILE = path.resolve('public/img/hero-poster-m.webp');

async function optimizeSelection() {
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
  console.log(`[optimize-images] Selection: ${converted} converted, ${skipped} up-to-date.`);
}

async function optimizeWorkshop() {
  const entries = await fs.readdir(WORKSHOP_DIR, { withFileTypes: true }).catch(() => []);
  let converted = 0;
  let skipped = 0;

  for (const entry of entries) {
    if (!entry.isFile() || !/\.jpe?g$/i.test(entry.name)) continue;
    const srcPath = path.join(WORKSHOP_DIR, entry.name);
    const outPath = path.join(WORKSHOP_DIR, entry.name.replace(/\.jpe?g$/i, '.webp'));
    try {
      const [srcStat, outStat] = await Promise.all([
        fs.stat(srcPath),
        fs.stat(outPath).catch(() => null),
      ]);
      // Re-encode if missing, older than source, or bloated (>80% of source JPG size)
      if (
        outStat &&
        outStat.mtimeMs >= srcStat.mtimeMs &&
        outStat.size > 0 &&
        outStat.size < srcStat.size * 0.8
      ) {
        skipped++;
        continue;
      }
      await sharp(srcPath)
        .rotate()
        .resize({ width: 1200, withoutEnlargement: true })
        .webp({ quality: 72, effort: 6 })
        .toFile(outPath);
      converted++;
    } catch (err) {
      console.warn(`[optimize-images] Workshop skipped ${entry.name}:`, err.message);
    }
  }
  console.log(`[optimize-images] Workshop: ${converted} converted, ${skipped} up-to-date.`);
}

async function optimizeHeroPoster() {
  const srcStat = await fs.stat(HERO_SRC).catch(() => null);
  if (!srcStat) return;
  const targets = [
    { out: HERO_DESKTOP, width: 1440, quality: 74 },
    { out: HERO_MOBILE, width: 720, quality: 70 },
  ];
  for (const t of targets) {
    const outStat = await fs.stat(t.out).catch(() => null);
    if (outStat && outStat.mtimeMs >= srcStat.mtimeMs && outStat.size > 0) continue;
    await sharp(HERO_SRC)
      .rotate()
      .resize({ width: t.width, withoutEnlargement: true })
      .webp({ quality: t.quality, effort: 6 })
      .toFile(t.out);
    console.log(`[optimize-images] Generated ${path.basename(t.out)}`);
  }
}

async function run() {
  await optimizeSelection();
  await optimizeWorkshop();
  await optimizeHeroPoster();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
