import './DocLayout.css';

import { reatomFactoryComponent } from '@consta/uikit/__internal__/src/utils/state/reatomFactoryComponent';
import { cnMixScrollBar } from '@consta/uikit/MixScrollBar';
import { wrap } from '@reatom/core';
import React from 'react';

import { gapMapAtom, sizeMapAtom } from '##/modules/adaptiveSize';
import { breakpointsAtom } from '##/modules/breakpoints';
import {
  desktopHeaderHeightAtom,
  headerElAtom,
  rightSideFixedAtom,
  rightSideNegativeAddendHeightAtom,
} from '##/modules/layout';
import { mainTabIsVariantsAtom } from '##/modules/stand';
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
          ['--doc-layout-right-side-negative-addend-height' as string]: `${rightSideNegativeAddendHeightAtom()}px`,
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
    const isVariantPage = mainTabIsVariantsAtom();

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
            <div
              className={cnDocLayout('Page', {
                variants: isVariantPage,
              })}
            >
              {!isVariantPage ? (
                <div className={cnDocLayout('Content')}>
                  {props.children}
                  {props.footer}
                </div>
              ) : (
                props.children
              )}
            </div>
            {!isVariantPage && (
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
            )}
          </div>
        </DocLayoutRoot>
      );
    }

    return (
      <DocLayoutRoot>
        <div className={cnDocLayout('Grid')}>
          <div className={cnDocLayout('MobileHeader')}>
            {props.mobileHeader}
          </div>
          <DocLayoutLeftSide>
            {breakpoints.m && props.desktopHeader}
            {props.menu}
          </DocLayoutLeftSide>
          <div className={cnDocLayout('Page', { variants: isVariantPage })}>
            <div className={cnDocLayout('Content')}>
              <div className={cnDocLayout('Title')}>{props.title}</div>
              <div
                className={cnDocLayout('Paper', { bordered: isVariantPage })}
              >
                {props.children}
              </div>
            </div>
            {props.footer}
          </div>
          <DocLayoutRightSide>{props.links}</DocLayoutRightSide>
        </div>
      </DocLayoutRoot>
    );
  };
});
