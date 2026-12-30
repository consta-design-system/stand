import './Variants.css';

import { IconCollapse } from '@consta/icons/IconCollapse';
import { IconExpand } from '@consta/icons/IconExpand';
import { IconSettings } from '@consta/icons/IconSettings';
import { Button } from '@consta/uikit/Button';
import { cnTheme } from '@consta/uikit/Theme';
import { useBreakpoints } from '@consta/uikit/useBreakpoints';
import { useClickOutside } from '@consta/uikit/useClickOutside';
import { useFlag } from '@consta/uikit/useFlag';
import { useAtom } from '@reatom/react';
import React, { useEffect, useRef, useState } from 'react';

import { VariantsBoard } from '##/containers/VariantsBoard';
import { breakpointsAtom } from '##/modules/breakpoints';
import { buildPath, routesNames } from '##/modules/router';
import { variantThemeAtom } from '##/modules/theme';
import { cn } from '##/utils/bem';

import { useFullScreen, ZIndexContext } from './helpers';
import { VariantsResolutions } from './VariantsResolutions';
import { VariantsThemeToggler } from './VariantsThemeToggler';

const cnVariants = cn('Variants');

export const Variants: React.FC<{ stand: string; lib: string }> = ({
  stand,
  lib,
}) => {
  const [openBoard, setOpenBoard] = useFlag();
  const [isLoad, setIsLoad] = useFlag(true);
  const [openResolutionsMenu, setOpenResolutionsMenu] = useState<boolean>();
  const [openThemeMenu, setOpenThemeMenu] = useState<boolean>();
  const [resolution, setResolution] = useState<number>(0);
  const [fullScreen, setFullscreen] = useFullScreen();
  const { isDesctop } = useBreakpoints({
    map: { isDesctop: 900 },
    isActive: true,
  });

  const [theme] = useAtom(variantThemeAtom);

  const componentRef = useRef<HTMLDivElement>(null);
  const refBoard = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLButtonElement>(null);
  const [breakpoints] = useAtom(breakpointsAtom);

  const src = buildPath(routesNames.LIBS_VARIANTS, { stand, lib });

  useClickOutside({
    isActive: !isDesctop,
    ignoreClicksInsideRefs: [refBoard, settingsRef],
    handler: setOpenBoard.off,
  });

  useEffect(() => {
    !fullScreen && setResolution(0);
  }, [fullScreen]);

  return (
    <ZIndexContext.Provider value={fullScreen ? 101 : undefined}>
      <div className={cnVariants({ fullScreen, breakpointM: breakpoints.m })}>
        <div className={cnVariants('Body')}>
          {!isDesctop && (
            <Button
              view="clear"
              ref={settingsRef}
              className={cnVariants('Settings', { open: openBoard }, [
                cnTheme({ color: theme.color.primary }),
              ])}
              iconLeft={IconSettings}
              onClick={setOpenBoard.toggle}
              size="s"
            />
          )}
          <div
            className={cnVariants('Component', [
              cnTheme({ color: theme.color.primary }),
            ])}
            ref={componentRef}
          >
            <iframe
              className={cnVariants('Iframe')}
              style={{ width: resolution || undefined }}
              title="variants"
              src={src}
              onLoad={setIsLoad.off}
            />
          </div>
        </div>
        <div
          className={cnVariants('Overlay', {
            visible: openBoard || openResolutionsMenu || openThemeMenu,
            fullScreen,
          })}
        />
        <div
          ref={refBoard}
          className={cnVariants('BoardWrapper', { open: openBoard })}
        >
          <div className={cnVariants('BoardContainer', { open: openBoard })}>
            <div className={cnVariants('Controls')}>
              <div className={cnVariants('Block')}>
                <VariantsResolutions
                  onOpen={setOpenResolutionsMenu}
                  onSelect={setResolution}
                  componentRef={componentRef}
                />
                <VariantsThemeToggler onOpen={setOpenThemeMenu} />
              </div>
              <Button
                size="xs"
                form="round"
                onlyIcon
                iconLeft={fullScreen ? IconCollapse : IconExpand}
                onClick={setFullscreen}
              />
            </div>
            {!isLoad && (
              <VariantsBoard
                className={cnVariants('Board', {
                  open: openBoard,
                })}
              />
            )}
          </div>
        </div>
      </div>
      <div className={cnVariants('Fake', { fullScreen })} />
    </ZIndexContext.Provider>
  );
};
