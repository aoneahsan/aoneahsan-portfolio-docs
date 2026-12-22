import type {ComponentProps, ReactNode} from 'react';
import CopyrightOriginal from '@theme-original/Footer/Copyright';
import LanguageControl from '@site/src/components/LanguageControl';

/** The footer's last line: the language first, then who made this. */
export default function Copyright(props: ComponentProps<typeof CopyrightOriginal>): ReactNode {
  return <div className="footer-last"><LanguageControl place="footer" /><CopyrightOriginal {...props} /></div>;
}
