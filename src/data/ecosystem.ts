import roster from './ecosystem.json';
import {text, type TextId} from '@site/src/i18n/text';

export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly liveUrl: string;
  readonly docsUrl: string | null;
  readonly card: string;
  readonly question: string;
  readonly logo: string;
}

export const ECOSYSTEM_SOURCE_COMMIT = roster.sourceCommit;
const released = roster.products.filter(
  (product) => product.id !== roster.currentProductId && Boolean(product.liveUrl),
);

if (released.length !== roster.products.length) {
  throw new Error('The docs ecosystem source includes the current product or a product without a live URL.');
}

/** The roster with its card line and question in the page's language. */
export const ECOSYSTEM_PRODUCTS: readonly EcosystemProduct[] = released.map((product) => ({
  ...product,
  card: text(`product.${product.id}.card` as TextId),
  question: text(`product.${product.id}.question` as TextId),
}));
