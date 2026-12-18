import './StandPageNavigation.css';

import { IconComponent } from '@consta/icons/Icon';
import { IconForward } from '@consta/icons/IconForward';
import { IconGitHub } from '@consta/icons/IconGitHub';
import { IconKebab } from '@consta/icons/IconKebab';
import { Button } from '@consta/uikit/Button';
import { ContextMenu } from '@consta/uikit/ContextMenu';
import { Tabs } from '@consta/uikit/Tabs';
import { useTheme } from '@consta/uikit/Theme';
import { useClickOutside } from '@consta/uikit/useClickOutside';
import { useFlag } from '@consta/uikit/useFlag';
import { useAction, useAtom } from '@reatom/react';
import React, { useCallback, useEffect, useMemo, useRef } from 'react';

import { useStand } from '##/containers/StandPage/helpers';
import IconFigma from '##/icons/Figma.icon.svg';
import { breakpointsAtom } from '##/modules/breakpoints';
import { navigateToAction, routerAtom, routesNames } from '##/modules/router';
import { componentRepositoryUrlAtom, figmaAtom } from '##/modules/stand';
import { cn } from '##/utils/bem';

import { NavigationItem, useNavigationList } from './helpers';

type Props = {
  className?: string;
};

type LinkItem = {
  label: string;
  href: string;
  icon: IconComponent;
  onlyIcon: boolean;
  iconSize: 'm' | 'xs';
};

const cnStandPageNavigation = cn('StandPageNavigation');

export const StandPageNavigation = ({ className }: Props) => {
  const navigateTo = useAction(navigateToAction);
  const [router] = useAtom(routerAtom);
  const stand = useStand();

  const navigationList = useNavigationList();
  const ref = useRef<HTMLDivElement>(null);
  const anchorContextMenu = useRef<HTMLButtonElement>(null);
  const [breakpoints] = useAtom(breakpointsAtom);

  const { themeClassNames } = useTheme();
  const [contextMenuIsOpen, setContextMenuIsOpen] = useFlag();

  const value = useMemo(
    () =>
      navigationList.find((item) => {
        if (item.id) {
          return item.id === router.route?.params.tab;
        }
        return routesNames.LIBS_LIB_STAND === router.route?.name;
      }) as NavigationItem,
    [router],
  );

  const codesandboxUrl = stand?.stand.sandbox;
  const [figmaUrl] = useAtom(figmaAtom);
  const [githubUrl] = useAtom(componentRepositoryUrlAtom);

  const hasLinks = Boolean(codesandboxUrl || figmaUrl || githubUrl);

  const handleClick = useCallback(
    (value: NavigationItem) => {
      if (value.id) {
        navigateTo({
          name: routesNames.LIBS_LIB_STAND_TAB,
          params: {
            stand: stand?.id,
            lib: stand?.lib.id,
            tab: value.id,
          },
        });
      } else {
        navigateTo({
          name: routesNames.LIBS_LIB_STAND,
          params: {
            stand: stand?.id,
            lib: stand?.lib.id,
          },
        });
      }
    },
    [stand],
  );

  useEffect(() => {
    if (
      navigationList.length === 1 &&
      router.route?.name !== routesNames.LIBS_LIB_STAND
    ) {
      navigateTo({
        name: routesNames.LIBS_LIB_STAND,
        params: {
          stand: stand?.id,
          lib: stand?.lib.id,
        },
      });
    }
  }, [stand?.id]);

  useClickOutside({
    isActive: true,
    ignoreClicksInsideRefs: [anchorContextMenu],
    handler: setContextMenuIsOpen.off,
  });

  if (navigationList.length <= 1) {
    return null;
  }

  const figmaItem: LinkItem | undefined = figmaUrl
    ? {
        label: 'Figma',
        href: figmaUrl,
        icon: IconFigma,
        onlyIcon: true,
        iconSize: 'm',
      }
    : undefined;

  const gitHubItem: LinkItem | undefined = githubUrl
    ? {
        label: 'Github',
        href: githubUrl,
        icon: IconGitHub,
        onlyIcon: true,
        iconSize: 'm',
      }
    : undefined;

  const codesandboxItem: LinkItem | undefined = codesandboxUrl
    ? {
        label: 'Codesandbox',
        href: `https://codesandbox.io/embed/${codesandboxUrl}`,
        icon: IconForward,
        onlyIcon: false,
        iconSize: 'xs',
      }
    : undefined;

  const items = [figmaItem, gitHubItem, codesandboxItem].filter((item) =>
    Boolean(item),
  ) as LinkItem[];

  return (
    <>
      <div ref={ref} className={cnStandPageNavigation(null, [className])}>
        <div
          className={cnStandPageNavigation('Wrapper', {
            breakpointM: breakpoints.m,
            hasLinks,
          })}
        >
          <Tabs
            size="s"
            className={cnStandPageNavigation('Tabs')}
            items={navigationList}
            value={value}
            onChange={handleClick}
            view={!breakpoints.m ? 'bordered' : 'clear'}
            fitMode="scroll"
          />
          {hasLinks && !breakpoints.s && (
            <div className={cnStandPageNavigation('Links', { mobile: true })}>
              <Button
                ref={anchorContextMenu}
                form="round"
                size="s"
                onlyIcon
                onClick={setContextMenuIsOpen.toggle}
                iconLeft={IconKebab}
                view="ghost"
              />
            </div>
          )}
          {hasLinks && breakpoints.s && (
            <div
              className={cnStandPageNavigation(
                'Links',
                { desktop: true, breakpointM: breakpoints.m },
                [themeClassNames.color.invert],
              )}
            >
              {items.map(({ onlyIcon, href, icon, label, iconSize }, index) => (
                <Button
                  key={index}
                  form="round"
                  size="s"
                  onlyIcon={onlyIcon}
                  as="a"
                  target="_blank"
                  href={href}
                  iconRight={icon}
                  iconSize={iconSize}
                  label={label}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <ContextMenu
        className={cnStandPageNavigation('ContextMenu')}
        anchorRef={anchorContextMenu}
        isOpen={contextMenuIsOpen}
        isMobile
        direction="downStartLeft"
        spareDirection="downStartLeft"
        getItemAs={() => 'a'}
        getItemAttributes={({ href }) => ({ href, target: '_blank' })}
        items={items}
      />
    </>
  );
};
