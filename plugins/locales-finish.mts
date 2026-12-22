/**
 * Joins the ten builds into one site, before `seo/finish.mjs` reads the sitemap.
 *
 * - `/sitemap.xml` lists every page in every language, each with links to its nine translations and `x-default`.
 *   Each language's own build wrote one for itself; those are removed, so there is one sitemap to submit.
 * - Files that only mean something at the root (`CNAME`, `robots.txt`, `llms.txt`, the fonts, ...) are copied into every
 *   language folder by Docusaurus; the copies are removed.
 */
import {existsSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SITE_URL = 'https://docs.aoneahsan.com';
const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(siteDir, 'build');
const DEFAULT_LOCALE = 'en';
const LOCALES = JSON.parse(readFileSync(path.join(siteDir, 'src/i18n/languages.json'), 'utf8')) as {code: string}[];
const folderOf = (code: string): string => code === DEFAULT_LOCALE ? '' : code;
const addressOf = (code: string, route: string): string => `${SITE_URL}/${code === DEFAULT_LOCALE ? '' : `${code}/`}${route}`;

/** The route of every page in one language's sitemap, with the day it last changed. */
function pagesOf(code: string): Map<string, string> {
  const root = addressOf(code, '');
  const xml = readFileSync(path.join(buildDir, folderOf(code), 'sitemap.xml'), 'utf8');
  return new Map([...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)].map((entry) => {
    const [loc = '', rest = ''] = [entry[1], entry[2]];
    if (!loc.startsWith(root)) throw new Error(`${code}: ${loc} is outside ${root}`);
    return [loc.slice(root.length), /<lastmod>([^<]+)/.exec(rest)?.[1] ?? ''];
  }));
}

const all = new Map(LOCALES.map(({code}) => [code, pagesOf(code)] as const));
const routes = [...(all.get(DEFAULT_LOCALE)?.keys() ?? [])];
for (const [code, pages] of all) {
  const missing = routes.filter((route) => !pages.has(route));
  if (missing.length || pages.size !== routes.length) throw new Error(`${code} has ${pages.size} pages, English has ${routes.length}; missing: ${missing.join(', ')}`);
}

const entries = LOCALES.flatMap(({code}) => routes.map((route) => {
  const alternates = [...LOCALES.map((other) => [other.code, addressOf(other.code, route)]), ['x-default', addressOf(DEFAULT_LOCALE, route)]];
  const lastmod = all.get(code)?.get(route);
  return `<url><loc>${addressOf(code, route)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${alternates.map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`).join('')}</url>`;
}));
writeFileSync(path.join(buildDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`);

const rootOnly = ['sitemap.xml', ...readdirSync(path.join(siteDir, 'static')).filter((name) => name !== 'img')];
for (const {code} of LOCALES.filter((row) => row.code !== DEFAULT_LOCALE)) {
  for (const name of rootOnly) {
    const copy = path.join(buildDir, code, name);
    if (existsSync(copy)) rmSync(copy, {recursive: true});
  }
}
console.log(`locales: ${entries.length} addresses in sitemap.xml, ${routes.length} pages in ${LOCALES.length} languages`);
