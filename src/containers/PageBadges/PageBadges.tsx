import { IconQuestion } from '@consta/icons/IconQuestion';
import { Badge } from '@consta/uikit/Badge';
import { cnMixFlex } from '@consta/uikit/MixFlex';
import { computed } from '@reatom/core';
import { reatomComponent } from '@reatom/react';
import React from 'react';

import { badgeStatusMap, standAtom } from '##/modules/stand';
import { cn } from '##/utils/bem';

const statusAtom = computed(() => {
  const stand = standAtom();
  return stand?.stand.status;
});

const versionAtom = computed(() => {
  const stand = standAtom();
  return stand?.stand.version;
});

const hasBadgesAtom = computed(() => {
  const status = statusAtom();
  const version = versionAtom();
  return status || version;
});

const cnBadges = cn('Badges');

export const PageBadges = reatomComponent(
  (props: React.HTMLAttributes<HTMLDivElement>) => {
    const status = statusAtom();
    const version = versionAtom();
    const hasBadges = hasBadgesAtom();

    if (!hasBadges) {
      return null;
    }

    return (
      <div
        {...props}
        className={cnBadges(null, [
          cnMixFlex({ flex: 'flex', gap: 'xs' }),
          props.className,
        ])}
      >
        {status && (
          <Badge
            label={status}
            iconLeft={IconQuestion}
            status={badgeStatusMap[status]}
            size="s"
            form="round"
            view="filled"
          />
        )}
        {version && (
          <Badge
            label={`Доступен с ${version}`}
            status="system"
            iconLeft={IconQuestion}
            size="s"
            form="round"
            view="filled"
          />
        )}
      </div>
    );
  },
);
