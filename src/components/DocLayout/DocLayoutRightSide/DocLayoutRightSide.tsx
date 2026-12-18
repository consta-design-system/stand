import './DocLayoutRightSide.css';

import { useClickOutside } from '@consta/uikit/useClickOutside';
import { useAction, useAtom } from '@reatom/react';
import React, { useRef } from 'react';

import { breakpointsAtom } from '##/modules/breakpoints';
import { openRightSideAtom } from '##/modules/layout';
import { cn } from '##/utils/bem';
import { createMods } from '##/utils/createMods';

const cnDocLayoutRightSide = cn('DocLayoutRightSide');

export const DocLayoutRightSide: React.FC<{
  children?: React.ReactNode;
}> = ({ children }) => {
  const [breakpoints] = useAtom(breakpointsAtom);
  const [open] = useAtom(openRightSideAtom);
  const closeRightSide = useAction(openRightSideAtom.setFalse);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside({
    isActive: breakpoints.m && !breakpoints.l,
    ignoreClicksInsideRefs: [ref],
    handler: closeRightSide,
  });

  if (!breakpoints.m || !children) {
    return null;
  }

  return (
    <div
      className={cnDocLayoutRightSide({
        open,
        ...createMods(breakpoints),
      })}
      ref={ref}
    >
      <div className={cnDocLayoutRightSide('Wrap')}>{children}</div>
    </div>
  );
};
