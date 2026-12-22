import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import {appHref} from '@site/src/i18n/locales';
import {text} from '@site/src/i18n/text';
import styles from './apps.module.css';

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  return (
    <Layout title={text('apps.title')} description={text('apps.description')}>
      <main className="container margin-vert--xl">
        <Heading as="h1">{text('apps.title')}</Heading>
        <p className={styles.lead}>{text('apps.lead')}</p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const current = platform.id === CURRENT_SURFACE;
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{platform.name}</span>
                <Heading as="h2" className={styles.title}>{text(`platform.${platform.id}.title`)}</Heading>
                <p>{text(`platform.${platform.id}.text`)}</p>
                {current
                  ? <span className={styles.here}>{text('platform.here')}</span>
                  : <Link className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={appHref(platform.href, currentLocale)}>{text(`platform.${platform.id}.cta`)}</Link>}
              </article>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}
