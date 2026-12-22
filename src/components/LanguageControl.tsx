import {useEffect, useId, useRef, useState, type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useHistorySelector} from '@docusaurus/theme-common';
import {useAlternatePageUtils} from '@docusaurus/theme-common/internal';
import {LOCALES} from '@site/src/i18n/locales';
import {text} from '@site/src/i18n/text';
import styles from './LanguageControl.module.css';

const line = {fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

/** This page in the ten languages: ordinary links, so they work without JavaScript and a crawler can follow them. */
function LanguageList({id}: {readonly id: string}): ReactNode {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const alternate = useAlternatePageUtils();
  const rest = useHistorySelector((history) => `${history.location.search}${history.location.hash}`);
  return <ul className={styles.list} id={id}>
    {LOCALES.map(({code, endonym, dir}) => <li key={code}>
      <a href={`${alternate.createUrl({locale: code, fullyQualified: false})}${rest}`} hrefLang={code} lang={code} dir={dir} aria-current={code === currentLocale ? 'true' : undefined}>{endonym}</a>
    </li>)}
  </ul>;
}

/** One list behind two buttons: the globe in the header at every width, and the named button on the footer's last line. */
export default function LanguageControl({place}: {readonly place: 'header' | 'footer'}): ReactNode {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useId();
  const name = LOCALES.find(({code}) => code === currentLocale)?.endonym ?? currentLocale;

  useEffect(() => {
    if (!open) return undefined;
    root.current?.querySelector<HTMLElement>('[aria-current]')?.focus();
    const away = (event: PointerEvent): void => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent): void => { if (event.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', escape); };
  }, [open]);

  return <div className={`${styles.root} ${place === 'footer' ? styles.footer : ''}`} ref={root} onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button type="button" ref={button} className={styles.button} aria-expanded={open} aria-controls={open ? list : undefined} aria-label={place === 'footer' ? `${text('language.label')}: ${name}` : text('language.label')} onClick={() => setOpen((value) => !value)}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...line}><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20" /></svg>
      {place === 'footer' && <><span>{name}</span><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" {...line}><path d="M6 9l6 6 6-6" /></svg></>}
    </button>
    {open && <LanguageList id={list} />}
  </div>;
}
