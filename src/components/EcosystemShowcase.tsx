import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {ECOSYSTEM_PRODUCTS} from '@site/src/data/ecosystem';
import {text} from '@site/src/i18n/text';
import styles from './EcosystemShowcase.module.css';

/** How far the track scrolls to bring a card to its reading edge: the left one, or the right one in Arabic and Urdu. */
function startGap(container: HTMLElement, card: HTMLElement): number {
  const [track, box] = [container.getBoundingClientRect(), card.getBoundingClientRect()];
  return getComputedStyle(container).direction === 'rtl' ? box.right - track.right : box.left - track.left;
}

/** One contrast band before the shared footer on every public docs page. */
export default function EcosystemShowcase(): ReactNode {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = (): void => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (paused || interacting || reducedMotion) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % ECOSYSTEM_PRODUCTS.length), 10_000);
    return () => window.clearInterval(timer);
  }, [paused, interacting, reducedMotion]);

  useEffect(() => {
    const container = track.current;
    const target = container?.children.item(index);
    if (container && target instanceof HTMLElement) container.scrollTo({left: container.scrollLeft + startGap(container, target), behavior: reducedMotion ? 'instant' : 'smooth'});
  }, [index, reducedMotion]);

  return <section className={styles.band} aria-label={text('showcase.title')} onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    <div className="container">
      <div className={styles.heading}><div><p className={styles.eyebrow}>{text('showcase.eyebrow')}</p><h2 id="more-from-zaions">{text('showcase.title')}</h2><p>{text('showcase.lead')}</p></div>
        <div className={styles.controls}><button type="button" aria-label={text('showcase.previous')} onClick={() => setIndex((current) => (current - 1 + ECOSYSTEM_PRODUCTS.length) % ECOSYSTEM_PRODUCTS.length)}><span className={styles.dir} aria-hidden="true">←</span></button><button type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? text('showcase.play') : text('showcase.pause')}</button><button type="button" aria-label={text('showcase.next')} onClick={() => setIndex((current) => (current + 1) % ECOSYSTEM_PRODUCTS.length)}><span className={styles.dir} aria-hidden="true">→</span></button></div>
      </div>
      <div className={styles.track} ref={track}>
        {ECOSYSTEM_PRODUCTS.map((product) => <article className={styles.card} key={product.id}><div className={styles.cardHead}><img src={product.logo} width="48" height="48" alt="" loading="lazy" /><h3>{product.name}</h3></div><p>{product.card}</p><div className={styles.actions}><Link to={`/ecosystem/${product.id}/`}>{text('product.details')}</Link><a href={product.liveUrl} target="_blank" rel="noopener">{text('product.visit', {name: product.name})}</a></div></article>)}
      </div>
      <Link className={styles.all} to="/ecosystem/">{text('showcase.all')} <span className={styles.dir} aria-hidden="true">→</span></Link>
    </div>
  </section>;
}
