import './PageTitle.css';

import { Text } from '@consta/uikit/Text';
import { computed } from '@reatom/core';
import { reatomComponent } from '@reatom/react';
import React, { memo } from 'react';
import { useRoute } from 'react-router5';
import { State } from 'router5';

import { PageBadges } from '##/containers/PageBadges';
import { PageDescription } from '##/containers/PageDescription';
import { StandPageNavigation } from '##/containers/StandPageNavigation';
import { libAtom } from '##/modules/lib';
import {
  libsPageDescriptionAtom,
  libsPageItemsAtom,
  libsPageTitleAtom,
} from '##/modules/libsPage';
import { routesNames } from '##/modules/router';
import { routerAtom } from '##/modules/router/plugin';
import { standAtom } from '##/modules/stand';
import { cn } from '##/utils/bem';

const cnPageTitle = cn('PageTitle');

const pageTypeAtom = computed(() => {
  const { route } = routerAtom();
  if (!route) {
    return undefined;
  }

  if (route.name === routesNames.LIBS || route.name === routesNames.LIBS_LIB) {
    return route.name;
  }

  if (
    route.name === routesNames.LIBS_LIB_STAND ||
    route.name === routesNames.LIBS_LIB_STAND_TAB
  ) {
    return routesNames.LIBS_LIB_STAND;
  }

  return undefined;
});

const titleAtom = computed(() => {
  const pageType = pageTypeAtom();
  if (pageType === routesNames.LIBS) {
    return libsPageTitleAtom();
  }

  if (pageType === routesNames.LIBS_LIB) {
    return libAtom()?.title;
  }

  if (pageType === routesNames.LIBS_LIB_STAND) {
    return standAtom().stand.title;
  }
});

const descriptionAtom = computed(() => {
  const pageType = pageTypeAtom();
  if (pageType === routesNames.LIBS) {
    return libsPageDescriptionAtom();
  }

  if (pageType === routesNames.LIBS_LIB) {
    return libAtom()?.description;
  }

  if (pageType === routesNames.LIBS_LIB_STAND) {
    return standAtom().stand.description;
  }
});

export const PageTitle = memo(
  reatomComponent(() => {
    return (
      <div className={cnPageTitle()}>
        <Text className={cnPageTitle('Title')} lineHeight="m" weight="bold">
          {titleAtom()}
        </Text>

        <PageDescription description={descriptionAtom()} />

        <PageBadges />

        <StandPageNavigation />
      </div>
    );
  }),
);
