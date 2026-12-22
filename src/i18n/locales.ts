import rows from './languages.json';

/**
 * The ten languages of this site, in their fixed order. English is served at `/`, every other one at `/<code>/`.
 * The config, the language list, the search index and the build checks all read `languages.json`.
 */
export interface SiteLocale {
  readonly code: string;
  /** The language's name in its own script. */
  readonly endonym: string;
  readonly dir: 'ltr' | 'rtl';
  /** Search index languages. English stays beside each one, because product names are Latin everywhere.
   *  Hindi and Urdu have only `en`: lunr's Hindi module fails beside another language and there is no Urdu one, so the config
   *  gives their index a trimmer that keeps every script's letters. */
  readonly search: string[];
  /** Has its own font sheet at `/fonts/noto/<code>.css`. */
  readonly scriptFont: boolean;
}

export const LOCALES = rows as readonly SiteLocale[];

export const DEFAULT_LOCALE = 'en';

const APP_ORIGIN = 'https://aoneahsan.com';

/** The portfolio serves every public page in the same ten languages, so its links keep the reader's language. */
export function appHref(href: string, locale: string): string {
  if (locale === DEFAULT_LOCALE) return href;
  const url = new URL(href);
  return url.origin === APP_ORIGIN ? `${APP_ORIGIN}/${locale}${url.pathname === '/' ? '' : url.pathname}${url.search}${url.hash}` : href;
}
