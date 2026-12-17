import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const siteCfg = JSON.parse(await fs.readFile(path.resolve('src/data/site.json'), 'utf-8'));

async function walkHtml(dir, acc = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkHtml(full, acc);
    else if (entry.isFile() && entry.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

const mediaOrigin = (() => {
  const base = process.env.PUBLIC_MEDIA_BASE_URL || siteCfg.mediaBaseUrl || '';
  try { return base ? new URL(base).origin : ''; } catch { return ''; }
})();

const hasTurnstile = Boolean(process.env.PUBLIC_TURNSTILE_SITE_KEY || siteCfg.turnstileSiteKey);
const hasCfBeacon = Boolean(process.env.PUBLIC_CF_BEACON_TOKEN || siteCfg.cfBeaconToken);
const hasGa = Boolean(process.env.PUBLIC_GA_MEASUREMENT_ID || process.env.PUBLIC_GA_ID || siteCfg.gaMeasurementId);

const scriptOrigins = ["'self'"];
const frameOrigins = [];
const connectOrigins = ["'self'", 'https://formsubmit.co'];
const imgOrigins = ["'self'", 'data:', 'https://cdn.jsdelivr.net/gh/Hahasky-afk/'];
const mediaOrigins = ["'self'", 'https://cdn.jsdelivr.net/gh/Hahasky-afk/'];

if (mediaOrigin) {
  imgOrigins.push(mediaOrigin);
  mediaOrigins.push(mediaOrigin);
}
if (hasTurnstile) {
  scriptOrigins.push('https://challenges.cloudflare.com');
  frameOrigins.push('https://challenges.cloudflare.com');
  connectOrigins.push('https://challenges.cloudflare.com');
}
if (hasCfBeacon) {
  scriptOrigins.push('https://static.cloudflareinsights.com');
  connectOrigins.push('https://cloudflareinsights.com');
}
if (hasGa) {
  scriptOrigins.push('https://www.googletagmanager.com');
  connectOrigins.push('https://www.google-analytics.com', 'https://region1.google-analytics.com');
}

const files = await walkHtml(DIST_DIR);
for (const file of files) {
  let html = await fs.readFile(file, 'utf-8');
  const hashes = new Set();
  const re = /<script(?![^>]*\bsrc=)(?![^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const body = m[1];
    if (!body) continue;
    const digest = crypto.createHash('sha256').update(body, 'utf-8').digest('base64');
    hashes.add(`'sha256-${digest}'`);
  }

  const csp = [
    "default-src 'self'",
    `script-src ${[...scriptOrigins, ...hashes].join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    `img-src ${imgOrigins.join(' ')}`,
    `media-src ${mediaOrigins.join(' ')}`,
    `connect-src ${connectOrigins.join(' ')}`,
    "object-src 'none'",
    "base-uri 'none'",
    `frame-src ${frameOrigins.length ? frameOrigins.join(' ') : "'none'"}`,
    "form-action 'none'",
    'upgrade-insecure-requests',
  ].join('; ');

  const metaTag = `<meta http-equiv="Content-Security-Policy" content="${csp}">`;
  if (html.includes('http-equiv="Content-Security-Policy"')) {
    html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/i, metaTag);
  } else {
    html = html.replace(/<meta name="viewport"[^>]*>/i, (v) => `${v}${metaTag}`);
  }
  await fs.writeFile(file, html, 'utf-8');
}

console.log(`[postbuild] Injected strict CSP hashes into ${files.length} HTML files.`);

if (process.env.PUBLIC_STUDIO_PREVIEW === '1') {
  await fs.cp('previews/studio', path.join(DIST_DIR, 'studio'), {recursive:true});
}
