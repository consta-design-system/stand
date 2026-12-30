import { useAtom } from '@reatom/react';

import { standAtom } from '##/modules/stand';
import { PreparedStand } from '##/types';

export const useStand = () => {
  const [stand] = useAtom(standAtom);

  return stand;
};

export const getStandPath = (
  tab: string | undefined,
  standID: string,
  stand: PreparedStand,
) => {
  if (
    (tab === '' && stand.lazyAccess.stand) ||
    (tab && stand.lazyAccess[tab])
  ) {
    return `${standID}${tab ? `_${tab}` : ''}`;
  }
};
