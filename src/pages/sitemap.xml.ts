import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import {
  siteConfig,
  allProducts,
  allCollections,
  localePath,
  absoluteUrl,
  type LocaleCode,
} from '../lib/site';

function hreflangBlock(subpath: string) {
  const lines = siteConfig.locales.map(
    (l) =>
      `<xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${absoluteUrl(
        localePath(l.code as LocaleCode, subpath)
      )}"/>`
  );
  lines.push(
    `<xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(
      localePath('en', subpath)
    )}"/>`
  );
  return lines.join('');
}

export const GET: APIRoute = async () => {
  const urls: string[] = [];

  for (const loc of siteConfig.locales) {
    const code = loc.code as LocaleCode;
    // Homepage
    urls.push(
      `<url><loc>${absoluteUrl(localePath(code))}</loc>${hreflangBlock('')}</url>`
    );
    // All 83 style detail pages
    for (const p of allProducts) {
      const sub = `styles/${p.slug}/`;
      urls.push(
        `<url><loc>${absoluteUrl(localePath(code, sub))}</loc>${hreflangBlock(sub)}</url>`
      );
    }
  }

  for (const col of allCollections) {
    urls.push(
      `<url><loc>${absoluteUrl(`/collections/${col.slug}/`)}</loc></url>`
    );
  }

  urls.push(`<url><loc>${absoluteUrl('/blog/')}</loc></url>`);
  for (const post of await getCollection('blog')) {
    urls.push(`<url><loc>${absoluteUrl(`/blog/${post.id}/`)}</loc></url>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join(
    '\n'
  )}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
