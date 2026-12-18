import './SideLinks.css';

import { IconArrowLeft } from '@consta/icons/IconArrowLeft';
import { IconArrowRight } from '@consta/icons/IconArrowRight';
import { Button } from '@consta/uikit/Button';
import { cnMixScrollBar } from '@consta/uikit/MixScrollBar';
import { cnMixSpace } from '@consta/uikit/MixSpace';
import { Transition } from '@consta/uikit/Transition';
import { useAction, useAtom } from '@reatom/react';
import React, { memo, useRef } from 'react';

import { BannerLinks } from '##/components/BannerLinks';
import { MdxMenuTransfer } from '##/containers/MdxMenuTransfer';
import { breakpointsAtom } from '##/modules/breakpoints';
import { openRightSideAtom } from '##/modules/layout';
import { cn } from '##/utils/bem';

const cnSideLinks = cn('SideLinks');

const timeout = 400;

export const SideLinks = memo(() => {
  const toggleRightSide = useAction(openRightSideAtom.toggle);
  const [breakpoints] = useAtom(breakpointsAtom);
  const [openRightSide] = useAtom(openRightSideAtom);
  const isOpen = openRightSide || breakpoints.l;
  const withOpenButton = !breakpoints.l;
  const slotMainRef = useRef<HTMLDivElement>(null);

  return (
    <div className={cnSideLinks(null)}>
      <Transition
        in={isOpen}
        unmountOnExit
        timeout={timeout}
        onEntered={() => {
          slotMainRef.current?.scrollTo({ top: -9999999 });
        }}
      >
        {(animate) => {
          return (
            <div
              ref={slotMainRef}
              className={cnSideLinks('Slot', {
                animate,
                size: 'm',
                withOpenButton,
              })}
            >
              <div
                className={cnSideLinks('Content', [
                  cnMixSpace({ pV: 'xl', pH: 'm' }),
                  cnMixScrollBar({ invisible: true }),
                ])}
              >
                {withOpenButton && (
                  <div className={cnSideLinks('ControlsWrap')}>
                    <div className={cnSideLinks('Controls')}>
                      <Button
                        size="s"
                        view="ghost"
                        onlyIcon
                        iconLeft={IconArrowRight}
                        onClick={toggleRightSide}
                        form="round"
                      />
                    </div>
                  </div>
                )}

                <div className={cnSideLinks('Menu')}>
                  <MdxMenuTransfer />
                </div>

                <div className={cnSideLinks('BannerButtons')}>
                  <BannerLinks />
                </div>
              </div>
            </div>
          );
        }}
      </Transition>
      <Transition in={!isOpen} unmountOnExit timeout={timeout}>
        {(animate) => {
          return (
            <div
              className={cnSideLinks(
                'Slot',
                { animate, size: 's', withOpenButton },
                [
                  cnMixSpace({ pV: 'xl', pH: 's' }),
                  cnMixScrollBar({ invisible: true }),
                ],
              )}
            >
              <div className={cnSideLinks('BannerButtons', { center: true })}>
                <BannerLinks
                  className={cnSideLinks('MoreButton')}
                  view="popover"
                />
              </div>

              {withOpenButton && (
                <div className={cnSideLinks('ControlsWrap')}>
                  <div className={cnSideLinks('Controls')}>
                    <Button
                      size="s"
                      view="ghost"
                      onlyIcon
                      iconLeft={IconArrowLeft}
                      onClick={toggleRightSide}
                      form="round"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        }}
      </Transition>
    </div>
  );
});
