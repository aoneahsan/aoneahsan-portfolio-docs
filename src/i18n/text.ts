import {translate} from '@docusaurus/Translate';
import english from './en.json';

export type TextId = keyof typeof english;

/** A visible string in the page's language: `en.json` here, `i18n/<locale>/code.json` for the other nine. */
export function text(id: TextId, values?: Record<string, string | number>): string {
  return translate({id, message: english[id]}, values);
}
