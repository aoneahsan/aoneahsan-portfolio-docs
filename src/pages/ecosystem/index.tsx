import {useEffect, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {ECOSYSTEM_PRODUCTS, type EcosystemProduct} from '@site/src/data/ecosystem';
import EcosystemStructuredData from '@site/src/components/EcosystemStructuredData';
import {text} from '@site/src/i18n/text';
import styles from './index.module.css';

type View = 'grid' | 'list' | 'table';
const views: readonly View[] = ['grid', 'list', 'table'];
const readView = (): View => {
  if (typeof window === 'undefined') return 'grid';
  const value = new URL(window.location.href).searchParams.get('view');
  return views.includes(value as View) ? value as View : 'grid';
};

function Actions({product}: {readonly product: EcosystemProduct}): ReactNode {
  return <div className={styles.actions}>
    <Link to={`/ecosystem/${product.id}/`}>{text('product.details')}</Link>
    <a href={product.liveUrl} target="_blank" rel="noopener">{text('product.visit', {name: product.name})}</a>
  </div>;
}

/** Released work through three views; the URL keeps the chosen view on reload. */
export default function Ecosystem(): ReactNode {
  const [view, setView] = useState<View>('grid');
  const [query, setQuery] = useState('');
  useEffect(() => setView(readView()), []);
  const filtered = ECOSYSTEM_PRODUCTS.filter((product) =>
    `${product.name} ${product.card} ${product.question} ${product.category}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
  );
  // The link stands where each language's sentence puts it.
  const [before, after] = text('ecosystem.team').split('{link}');
  const changeView = (next: View): void => {
    setView(next);
    const url = new URL(window.location.href);
    if (next === 'grid') url.searchParams.delete('view');
    else url.searchParams.set('view', next);
    window.history.replaceState(window.history.state, '', url);
  };

  return <Layout title={text('ecosystem.title')} description={text('ecosystem.description')}>
    <EcosystemStructuredData />
    <main className={`container margin-vert--xl ${styles.page}`}>
      <p className={styles.eyebrow}>Ahsan Mahmood · Zaions</p>
      <Heading as="h1">{text('ecosystem.heading')}</Heading>
      <p className={styles.lead}>{text('ecosystem.lead')}</p>
      <Link to="/about-developer/">{text('ecosystem.how')}</Link>
      <div className={styles.toolbar}>
        <label>{text('ecosystem.find')} <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <div className={styles.views} role="group" aria-label={text('ecosystem.views')}>
          {views.map((option) => <button type="button" key={option} aria-pressed={view === option} onClick={() => changeView(option)}>{text(`ecosystem.view.${option}`)}</button>)}
        </div>
      </div>
      <p aria-live="polite">{text('ecosystem.count', {count: filtered.length, total: ECOSYSTEM_PRODUCTS.length})}</p>
      {view === 'table' ? <div className={styles.tableWrap}><table className={styles.table}><caption>{text('ecosystem.caption')}</caption><thead><tr><th scope="col">{text('ecosystem.column.product')}</th><th scope="col">{text('ecosystem.column.question')}</th><th scope="col">{text('ecosystem.column.open')}</th></tr></thead><tbody>
        {filtered.map((product) => <tr key={product.id}><th scope="row">{product.name}</th><td>{product.question}</td><td><Actions product={product} /></td></tr>)}
      </tbody></table></div> : <div className={`${styles.collection} ${view === 'list' ? styles.list : ''}`}>
        {filtered.map((product) => <article key={product.id} className={styles.card}><div className={styles.cardHead}><img src={product.logo} width="48" height="48" alt="" loading="lazy" /><Heading as="h2">{product.name}</Heading></div><p>{product.card}</p><Actions product={product} /></article>)}
      </div>}
      {filtered.length === 0 && <p>{text('ecosystem.none')}</p>}
      <p className={styles.attribution}>{before}<a href="https://zaions.com" target="_blank" rel="noopener">{text('ecosystem.zaions')}</a>{after}</p>
    </main>
  </Layout>;
}
