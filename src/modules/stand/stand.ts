import { computed, effect } from '@reatom/core';
import { State } from 'router5';

import { routerAtom, routesNames } from '##/modules/router';
// @ts-ignore: При сборке стенды осутствуют
import { stands } from '##/modules/stands';
import { PreparedStand, PreparedStandNopreparedLibs } from '##/types';
import { generateStandId } from '##/utils/generateStandId';

export const standIdAtom = computed(() => {
  const router = routerAtom();

  const standId = router.route?.params.stand as string | undefined;
  const libId = router.route?.params.lib as string | undefined;

  return generateStandId(libId, standId);
});

export const standAtom = computed(() => stands[standIdAtom()]);
export const standTabIdAtom = computed(() => routerAtom().route?.params.tab);

export const standLazyAccessVariantsAtom = computed(
  () => standAtom()?.lazyAccess.variants,
);
export const mainTabIsVariantsAtom = computed(
  () => standTabIdAtom() === undefined && standLazyAccessVariantsAtom(),
);

effect(() => {
  console.log('mainTabIsVariantsAtom', mainTabIsVariantsAtom());
  console.log(standLazyAccessVariantsAtom());
  console.log(standTabIdAtom());
});

export const getComponentRepositoryUrl = (stand: PreparedStand | undefined) => {
  if (!stand) {
    return;
  }

  const {
    componentDir,
    lib: { repositoryUrl },
  } = stand;

  const componentUrl =
    componentDir &&
    repositoryUrl &&
    `${repositoryUrl}/tree/master/${componentDir}`;

  return componentUrl;
};

export const componentRepositoryUrlAtom = computed(() =>
  getComponentRepositoryUrl(standAtom()),
);

export const getDocsUrl = (
  repositoryUrl: string | undefined,
  router: State,
  lazyAccess: Record<string, boolean>,
  path: string,
) => {
  if (!repositoryUrl) {
    return;
  }
  if (router.name === routesNames.LIBS_LIB_STAND) {
    return `${repositoryUrl}/tree/master/${path}.stand.mdx`;
  }
  if (
    router.name === routesNames.LIBS_LIB_STAND_TAB &&
    router.params.tab &&
    lazyAccess[router.params.tab]
  ) {
    return `${repositoryUrl}/tree/master/${path}.${router.params.tab}.stand.mdx`;
  }
};

export const docsRepositoryUrlAtom = computed(() => {
  const { route } = routerAtom();
  const stand = standAtom();

  if (!stand || !route) {
    return;
  }

  const {
    lazyAccess,
    lib: { repositoryUrl },
    repositoryPath,
  } = stand;

  return getDocsUrl(repositoryUrl, route, lazyAccess, repositoryPath);
});

export const issueRepositoryUrlAtom = computed(() => {
  const stand = standAtom();

  if (!stand) {
    return;
  }

  const {
    lib: { repositoryUrl },
  } = stand;

  return repositoryUrl && `${repositoryUrl}/issues/new/choose`;
});

export const figmaAtom = computed(() => standAtom()?.stand.figma);

const isVersion =
  (version: PreparedStandNopreparedLibs['stand']['status']) =>
  (stand: PreparedStandNopreparedLibs) =>
    stand.stand.status === version;

export const standOthersVersionsAtom = computed(() => {
  const others = standAtom()?.stand.otherVersion || [];

  return {
    deprecated: others.find(isVersion('deprecated')),
    canary: others.find(isVersion('canary')),
    stable: others.find(isVersion('stable')),
  };
});

export const standStatusAtom = computed(() => {
  return standAtom()?.stand.status;
});

export const badgeLabelStatusMap = {
  deprecated: 'deprecated',
  canary: 'canary',
  stable: 'Стабильный',
  inWork: 'В работе',
};

export const badgeStatusMap = {
  deprecated: 'error',
  canary: 'normal',
  stable: 'system',
  inWork: 'normal',
} as const;
