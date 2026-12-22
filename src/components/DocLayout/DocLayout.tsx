import './DocLayout.css';

import { reatomFactoryComponent } from '@consta/uikit/__internal__/src/utils/state/reatomFactoryComponent';
import { resizeObservedAtom } from '@consta/uikit/__internal__/src/utils/state/resizeObservedAtom';
import { cnMixScrollBar } from '@consta/uikit/MixScrollBar';
import { atom, wrap } from '@reatom/core';
import React from 'react';

import { gapMapAtom, sizeMapAtom } from '##/modules/adaptiveSize';
import { breakpointsAtom } from '##/modules/breakpoints';
import { cn } from '##/utils/bem';
import { createMods } from '##/utils/createMods';

import { DocLayoutLeftSide } from './DocLayoutLeftSide';
import { DocLayoutRightSide } from './DocLayoutRightSide';

const cnDocLayout = cn('DocLayout');

export const DocLayout: React.FC<{
  children?: React.ReactNode;
  desktopHeader?: React.ReactNode;
  mobileHeader?: React.ReactNode;
  menu?: React.ReactNode;
  links?: React.ReactNode;
  title?: React.ReactNode;
  footer?: React.ReactNode;
}> = reatomFactoryComponent(() => {
  const headerEl = atom<null | HTMLDivElement>(null);
  const headerSize = resizeObservedAtom(
    headerEl,
    (el) => `${el?.getBoundingClientRect().height || 0}px`,
  );

  return function (props) {
    const breakpoints = breakpointsAtom();
    const gapMap = gapMapAtom();
    const sizeMap = sizeMapAtom();

    if (breakpoints.m) {
      return (
        <div
          className={cnDocLayout(createMods(breakpoints))}
          style={{
            ...gapMap,
            ...sizeMap,
            ['--doc-layout-header-height' as string]: headerSize(),
          }}
        >
          <div className={cnDocLayout('Grid')}>
            <div
              className={cnDocLayout('Header')}
              ref={(el) => {
                wrap(headerEl.set(el));
              }}
            >
              {props.desktopHeader}
            </div>
            <div className={cnDocLayout('Title')}>{props.title}</div>
            <div
              className={cnDocLayout('Menu', [cnMixScrollBar({ size: 'xs' })])}
            >
              {props.menu}
            </div>
            <div className={cnDocLayout('Page')}>
              <div className={cnDocLayout('Content')}>{props.children}</div>
              {props.footer}
            </div>
            <div className={cnDocLayout('RightSide')}>{props.links}</div>
          </div>
        </div>
      );
    }

    return (
      <div
        className={cnDocLayout(createMods(breakpoints))}
        style={{ ...gapMap, ...sizeMap }}
      >
        <div className={cnDocLayout('Grid')}>
          {!breakpoints.m && (
            <div className={cnDocLayout('Header')}>{props.mobileHeader}</div>
          )}
          <div className={cnDocLayout('Title')}>{props.title}</div>
          <DocLayoutLeftSide>
            {breakpoints.m && props.desktopHeader}
            {props.menu}
          </DocLayoutLeftSide>
          <div className={cnDocLayout('Page')}>
            <div className={cnDocLayout('Content')}>
              <div className={cnDocLayout('Paper')}>{props.children}</div>
            </div>
            {props.footer}
          </div>
          <DocLayoutRightSide>{props.links}</DocLayoutRightSide>
        </div>
      </div>
    );
  };
});
