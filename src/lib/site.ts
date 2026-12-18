import site from '../data/site.json';
import products from '../data/products.json';
import collections from '../data/collections.json';

import en from '../data/locales/en.json';
import es from '../data/locales/es.json';
import pt from '../data/locales/pt.json';
import fr from '../data/locales/fr.json';
import ar from '../data/locales/ar.json';
import zhCn from '../data/locales/zh-cn.json';
import zhTw from '../data/locales/zh-tw.json';

export type LocaleCode = 'en' | 'es' | 'pt' | 'fr' | 'ar' | 'zh-cn' | 'zh-tw';

export const localeMap: Record<LocaleCode, typeof en> = {
  en,
  es,
  pt,
  fr,
  ar,
  'zh-cn': zhCn,
  'zh-tw': zhTw,
};

export const siteConfig = site;
export const allProducts = products;
export const allCollections = collections;

const productByCode = new Map(allProducts.map((p) => [p.code, p]));
const variantToParent = new Map<string, (typeof allProducts)[number]>();
for (const p of allProducts) {
  for (const sw of p.swatches || []) {
    if (!productByCode.has(sw.code)) {
      variantToParent.set(sw.code, p);
    }
  }
}

export function resolveStyleSlug(code: string): string {
  const direct = productByCode.get(code);
  if (direct) return direct.slug;
  const parent = variantToParent.get(code);
  if (parent) return parent.slug;
  return code.toLowerCase();
}

export function getAllSelectableCodes(): string[] {
  const codes = new Set<string>();
  for (const p of allProducts) {
    codes.add(p.code);
    for (const sw of p.swatches || []) {
      codes.add(sw.code);
    }
  }
  return [...codes];
}

export function getLocaleMeta(code: LocaleCode) {
  return site.locales.find((l) => l.code === code) || site.locales[0];
}

export function getLocaleData(code: LocaleCode) {
  return localeMap[code] || en;
}

export function localePath(code: LocaleCode, subpath = '') {
  const meta = getLocaleMeta(code);
  const clean = subpath.replace(/^\/+/, '');
  const base = meta.prefix ? `${meta.prefix}/` : '/';
  return clean ? `${base}${clean}` : base;
}

export function absoluteUrl(path: string) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${site.siteUrl}${clean}`;
}

export function mediaUrl(path: string) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const base = (import.meta.env.PUBLIC_MEDIA_BASE_URL || site.mediaBaseUrl || '').replace(/\/+$/, '');
  return base ? `${base}${clean}` : clean;
}

export function buildHreflangs(subpath = '') {
  const links = site.locales.map((loc) => ({
    hreflang: loc.hreflang,
    href: absoluteUrl(localePath(loc.code as LocaleCode, subpath)),
  }));
  links.push({
    hreflang: 'x-default',
    href: absoluteUrl(localePath('en', subpath)),
  });
  return links;
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.brand,
    url: `${site.siteUrl}/`,
    logo: `${site.siteUrl}/img/logo-on-light.png`,
    email: site.email,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    legalName: site.legalName,
  };
}

export function getCategoryCounts() {
  const counts: Record<string, number> = { all: allProducts.length };
  for (const p of allProducts) {
    for (const c of p.cats) {
      counts[c] = (counts[c] || 0) + 1;
    }
  }
  return counts;
}
