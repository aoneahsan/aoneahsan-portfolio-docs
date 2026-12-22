import {useEffect, useRef, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import SearchBarOriginal from '@theme-original/SearchBar';

/** The search plugin names its field "Search" in every language; this gives it the page's own word. */
export default function SearchBar(props: Record<string, unknown>): ReactNode {
  const root = useRef<HTMLDivElement>(null);
  const label = translate({id: 'theme.SearchBar.label', message: 'Search'});
  useEffect(() => { root.current?.querySelector('input')?.setAttribute('aria-label', label); }, [label]);
  return <div ref={root} className="navbar-search"><SearchBarOriginal {...props} /></div>;
}
