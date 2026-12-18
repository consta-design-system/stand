import './StandPage.css';

import React, { memo, useMemo } from 'react';
import { useRoute } from 'react-router5';

import { LazyDocs } from '##/components/LazyDocs';
import { PageDecorator } from '##/containers/PageDecorator';
import { Variants } from '##/containers/Variants';
import { cn } from '##/utils/bem';

import { getStandPath, useStand } from './helpers';

const cnStandPage = cn('StandPage');

export const StandPage: React.FC = memo(() => {
  const stand = useStand();
  const standID = stand?.path;
  const route = useRoute();

  const tab = useMemo(
    () =>
      stand?.lib.standTabs?.find(
        (item) => item.id === (route.route.params.tab || ''),
      ),
    [route.route.params.tab],
  );

  if (!standID) {
    return null;
  }

  const standPath = getStandPath(tab?.id, standID, stand);

  if (tab?.id === '' && stand.lazyAccess.variants) {
    return (
      <PageDecorator key={standID}>
        <Variants
          stand={route.route.params.stand as string}
          lib={route.route.params.lib as string}
        />
      </PageDecorator>
    );
  }

  return (
    <PageDecorator key={standID}>
      <div>
        {standPath && (
          <div className={cnStandPage('Docs')}>
            <LazyDocs key={standPath} id={standPath} />
          </div>
        )}
      </div>
    </PageDecorator>
  );
});
