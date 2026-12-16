import { useAtom } from '@reatom/react';
import { useEffect } from 'react';

import { libAtom } from '##/modules/lib';
import { standAtom } from '##/modules/stand';

export const useDocumentTitle = () => {
  const [stand] = useAtom(standAtom);
  const [lib] = useAtom(libAtom);
  const pageTitle = stand?.stand.title ?? lib?.title;

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | CONSTA` : 'CONSTA';
  }, [pageTitle]);
};
