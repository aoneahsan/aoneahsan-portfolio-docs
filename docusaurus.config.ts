import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import lunr from 'lunr';
import type {Config, Plugin} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import feedPlugin from './plugins/feed';
import {APPS_LASTMOD, OTHER_PLATFORMS} from './src/data/platforms';
import {SEO_REDIRECTS} from './plugins/seo-redirects.mts';
import ownerProfile from './src/data/owner-profile.json';
import {appHref, DEFAULT_LOCALE, LOCALES} from './src/i18n/locales';
import english from './src/i18n/en.json';

const siteUrl = 'https://docs.aoneahsan.com';

// The classic theme starts its code highlighter on every page, and no page here has code to colour (`src/theme/CodeBlock`).
const highlighterStart = path.join(path.dirname(createRequire(import.meta.url).resolve('@docusaurus/theme-classic/package.json')), 'lib', 'prism-include-languages');
const withoutHighlighter = (): Plugin => ({
  name: 'without-highlighter',
  configureWebpack: () => ({resolve: {alias: {[highlighterStart]: false, [`${highlighterStart}.js`]: false}}}),
});

// Docusaurus reads this file once per language and names the one being built here.
const code = process.env.DOCUSAURUS_CURRENT_LOCALE ?? DEFAULT_LOCALE;
const locale = LOCALES.find((row) => row.code === code);
if (!locale) throw new Error(`No language "${code}" in src/i18n/locales.ts`);
const home = code === DEFAULT_LOCALE ? siteUrl : `${siteUrl}/${code}`;
const translated: Record<string, {message: string}> = code === DEFAULT_LOCALE
  ? {}
  : JSON.parse(readFileSync(path.join(process.cwd(), 'i18n', code, 'code.json'), 'utf8'));
const say = (id: keyof typeof english): string => translated[id]?.message ?? english[id];
const app = (href: string): string => appHref(href, code);

// lunr's own trimmer cuts every letter outside Latin off a word. The other languages bring one with their module;
// Hindi and Urdu are indexed without one (src/i18n/locales.ts), so their index would lose every word without this.
if (code !== DEFAULT_LOCALE && locale.search.join() === 'en') {
  const trimmer = (token: lunr.Token): lunr.Token => token.update((word) => word.replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, ''));
  lunr.Pipeline.registerFunction(trimmer, 'everyScriptTrimmer');
  lunr.trimmer = trimmer;
}

// Page counting. The ID comes from a git-ignored `.env` (see `.env.example`); without one nothing is counted.
try {
  process.loadEnvFile('.env');
} catch {
  // no .env: the site builds without page counting
}
const gaMeasurementId = process.env.GA_MEASUREMENT_ID?.trim() ?? '';

const config: Config = {
  headTags: [
    {tagName: 'link', attributes: {rel: 'alternate', type: 'application/rss+xml', title: say('feed.title'), href: `${home}/feed.xml`}},
    ...(locale.scriptFont ? [{tagName: 'link', attributes: {rel: 'stylesheet', href: `/fonts/noto/${code}.css`}}] : []),
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'}},
    {tagName: 'link', attributes: {rel: 'manifest', href: '/site.webmanifest'}},
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#110b06'}},
    {tagName: 'meta', attributes: {property: 'og:site_name', content: 'Ahsan Mahmood'}},
    {tagName: 'meta', attributes: {name: 'yandex-verification', content: 'bfb02722189028cf'}},
    // The publisher entity on every page (aoneahsan-portfolio-docs#1, owner 2026-11-27): the owner's Person under the
    // one @id every site of his uses, and the Zaions Organization, both from
    // projects-finalization-record/ecosystem/owner-profile.json. plugins/seo-contract.mts fails the build without it.
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': 'https://aoneahsan.com/#person',
            name: ownerProfile.person.name,
            alternateName: ownerProfile.person.alternateName,
            url: ownerProfile.person.url,
            jobTitle: ownerProfile.person.jobTitle,
            worksFor: {'@id': 'https://zaions.com/#organization'},
            sameAs: ownerProfile.person.sameAs,
          },
          {
            '@type': 'Organization',
            '@id': 'https://zaions.com/#organization',
            name: ownerProfile.organization.name,
            alternateName: ownerProfile.organization.alternateName,
            url: ownerProfile.organization.url,
            logo: ownerProfile.organization.logo,
            founder: {'@id': 'https://aoneahsan.com/#person'},
            sameAs: ownerProfile.organization.sameAs,
          },
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            name: 'Ahsan Mahmood — portfolio guide',
            url: `${siteUrl}/`,
            inLanguage: LOCALES.map((row) => row.code),
            publisher: {'@id': 'https://aoneahsan.com/#person'},
            author: {'@id': 'https://aoneahsan.com/#person'},
          },
        ],
      }),
    },
  ],
  title: 'Ahsan Mahmood',
  tagline: say('site.tagline'),
  favicon: 'img/favicon.ico',
  url: siteUrl,
  baseUrl: '/',
  organizationName: 'aoneahsan',
  projectName: 'aoneahsan-portfolio-docs',
  trailingSlash: true,
  future: {
    // Every v4 flag except the cascade layers: the build rewrites those for older browsers as selectors that outrank
    // src/css/custom.css, and the site then shows system fonts instead of its own.
    v4: {removeLegacyPostBuildHeadAttribute: true, siteStorageNamespacing: true, fasterByDefault: true, mdx1CompatDisabledByDefault: true, useCssCascadeLayers: false},
    faster: true,
  },
  onBrokenLinks: 'throw',
  markdown: {format: 'detect', hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: LOCALES.map((row) => row.code),
    // The addresses are written out because each language is built on its own (`yarn build`), and Docusaurus gives a
    // language that is built alone the root address.
    localeConfigs: Object.fromEntries(LOCALES.map((row) => [row.code, {
      label: row.endonym, direction: row.dir, htmlLang: row.code, calendar: 'gregory',
      baseUrl: row.code === DEFAULT_LOCALE ? '/' : `/${row.code}/`,
    }])),
  },
  themes: [
    // Named by package and imported plugins, never require.resolve(): Docusaurus ships the site config to the
    // browser, and a resolved path would publish this machine's folders (plugins/feed.ts fails the build if it does).
    ['@easyops-cn/docusaurus-search-local', {
      hashed: true,
      indexDocs: true,
      indexBlog: false,
      indexPages: true,
      docsRouteBasePath: '/',
      language: locale.search,
      highlightSearchTermsOnTargetPage: true,
      searchResultLimits: 12,
      searchResultContextMaxLength: 60,
      explicitSearchResultPath: true,
    }],
  ],
  plugins: [
    feedPlugin,
    withoutHighlighter,
    // Retired tag pages lead to real pages; plugins/seo-contract.mts re-checks every one after the build. They were only
    // ever English.
    ...(code === DEFAULT_LOCALE ? [['@docusaurus/plugin-client-redirects', {redirects: SEO_REDIRECTS.map(({to, from}) => ({to, from: [...from]}))}] as [string, object]] : []),
  ],
  customFields: { pageCount: { id: gaMeasurementId } },

  clientModules: ['./src/clientModules/pageCount.ts'],

  presets: [
    ['classic', {
      docs: {
        routeBasePath: '/',
        sidebarPath: './sidebars.ts',
        // docs/PACKAGES.md and docs/search-consoles/ are fleet fixed-path records, never published pages.
        // `exclude` replaces the defaults, so they are restated.
        exclude: ['**/_*.{js,jsx,ts,tsx,md,mdx}', '**/_*/**', '**/*.test.{js,jsx,ts,tsx}', '**/__tests__/**', 'PACKAGES.md', 'search-consoles/**'],
        showLastUpdateTime: true,
        showLastUpdateAuthor: true,
      },
      blog: false,
      sitemap: {
        lastmod: 'date',
        changefreq: null,
        priority: null,
        ignorePatterns: ['/search', '/search/', '/search/**', '/tags', '/tags/', '/tags/**'],
        // Two pages are components with no date of their own: /apps/ takes the newest proof date of the places it
        // lists, /ecosystem/ the newest date among the product pages it links.
        createSitemapItems: async ({defaultCreateSitemapItems, ...params}) => {
          const items = await defaultCreateSitemapItems(params);
          const newest = items.filter((item) => item.url.includes('/ecosystem/')).map((item) => item.lastmod ?? '').sort().at(-1);
          return items.map((item) => item.lastmod ? item : {...item, lastmod: item.url.endsWith('/apps/') ? APPS_LASTMOD : newest});
        },
      },
      theme: {customCss: './src/css/custom.css'},
    } satisfies Preset.Options],
  ],
  themeConfig: {
    image: 'img/og.png',
    colorMode: {defaultMode: 'dark', disableSwitch: false, respectPrefersColorScheme: true},
    navbar: {
      title: '',
      logo: {alt: 'Ahsan Mahmood', src: 'img/logo-horizontal.svg', srcDark: 'img/logo-horizontal-reversed.svg', width: 191, height: 35},
      items: [
        {to: '/compare', label: 'Compare', position: 'left'},
        {to: '/ecosystem/', label: 'Zaions products', position: 'left'},
        {
          type: 'dropdown',
          label: 'Get Ahsan Mahmood',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: platform.name, href: app(platform.href)})),
            {label: 'All places', to: '/apps/'},
          ],
        },
        {href: app('https://aoneahsan.com/projects'), label: 'Projects', position: 'right', className: 'navbar-roomy'},
        {href: app('https://aoneahsan.com/contact'), label: 'Contact', position: 'right', className: 'navbar-roomy'},
        {type: 'custom-language', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {title: 'Get Ahsan Mahmood', items: [...OTHER_PLATFORMS.map((platform) => ({label: platform.name, href: app(platform.href)})), {label: 'All places', to: '/apps/'}]},
        {title: 'Guide', items: [{label: 'Compare', to: '/compare'}, {label: 'Zaions products', to: '/ecosystem/'}, {label: 'Sitemap', to: '/sitemap'}, {label: 'Feed', to: '/feed'}]},
        {title: 'Ahsan Mahmood', items: [{label: 'About the developer', to: '/about-developer/'}, {label: 'Projects', href: app('https://aoneahsan.com/projects')}, {label: 'Contact', href: app('https://aoneahsan.com/contact')}]},
      ],
      copyright: 'Ahsan Mahmood — developed with love by the Zaions team',
    },
  },
};

export default config;
