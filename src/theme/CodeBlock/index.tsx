import React, {type ReactNode} from 'react';

/**
 * A code block without syntax colours.
 *
 * No page here has one, yet the theme's own component and its highlighter were half of the work each page did to start
 * (36 of 67 ms, 2026-12-23). The highlighter's start-up module is left out in `docusaurus.config.ts`.
 */
export default function CodeBlock({children}: {readonly children?: ReactNode}): React.JSX.Element {
  return <pre tabIndex={0}><code>{children}</code></pre>;
}
