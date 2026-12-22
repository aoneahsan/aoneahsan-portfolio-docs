import type {ReactNode} from 'react';
import ComponentTypesOriginal from '@theme-original/NavbarItem/ComponentTypes';
import LanguageControl from '@site/src/components/LanguageControl';

/** The globe stays in the bar at every width, so the phone menu does not repeat it. */
function LanguageGlobe({mobile}: {readonly mobile?: boolean}): ReactNode {
  return mobile ? null : <LanguageControl place="header" />;
}

export default {...ComponentTypesOriginal, 'custom-language': LanguageGlobe};
