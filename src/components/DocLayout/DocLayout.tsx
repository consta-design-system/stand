import './DocLayout.css';

import { reatomFactoryComponent } from '@consta/uikit/__internal__/src/utils/state/reatomFactoryComponent';
import { reatomComponent, useAtom } from '@reatom/react';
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
  return function (props) {
    const breakpoints = breakpointsAtom();
    const gapMap = gapMapAtom();
    const sizeMap = sizeMapAtom();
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
