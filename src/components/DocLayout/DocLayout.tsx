import './DocLayout.css';

import { onEventEffect } from '@consta/uikit/__internal__/src/utils/state/onEventEffect';
import { reatomFactoryComponent } from '@consta/uikit/__internal__/src/utils/state/reatomFactoryComponent';
import { resizeObservedAtom } from '@consta/uikit/__internal__/src/utils/state/resizeObservedAtom';
import { cnMixScrollBar } from '@consta/uikit/MixScrollBar';
import { atom, AtomLike, wrap } from '@reatom/core';
import React from 'react';

import { gapMapAtom, sizeMapAtom } from '##/modules/adaptiveSize';
import { breakpointsAtom } from '##/modules/breakpoints';
import {
  desktopHeaderHeightAtom,
  headerElAtom,
  headerSizeAtom,
  rightSideFixedAtom,
} from '##/modules/layout';
import { cn } from '##/utils/bem';
import { createMods } from '##/utils/createMods';

import { DocLayoutLeftSide } from './DocLayoutLeftSide';
import { DocLayoutRightSide } from './DocLayoutRightSide';

const cnDocLayout = cn('DocLayout');

const DocLayoutRoot: React.FC<{
  children?: React.ReactNode;
}> = reatomFactoryComponent(() => {
  return function ({ children }) {
    return (
      <div
        className={cnDocLayout(createMods(breakpointsAtom()))}
        style={{
          ...gapMapAtom(),
          ...sizeMapAtom(),
          ['--doc-layout-header-height' as string]: `${desktopHeaderHeightAtom()}px`,
        }}
      >
        {children}
      </div>
    );
  };
});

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

    if (breakpoints.m) {
      return (
        <DocLayoutRoot>
          <div className={cnDocLayout('Grid')}>
            <div
              className={cnDocLayout('Header')}
              ref={wrap(headerElAtom.setElement)}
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
            <div
              className={cnDocLayout('RightSide', {
                fixed: rightSideFixedAtom(),
              })}
            >
              {breakpoints.l ? (
                props.links
              ) : (
                <DocLayoutRightSide>{props.links}</DocLayoutRightSide>
              )}
            </div>
          </div>
        </DocLayoutRoot>
      );
    }

    return (
      <DocLayoutRoot>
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
      </DocLayoutRoot>
    );
  };
});
