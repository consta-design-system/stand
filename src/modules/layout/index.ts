import { onEventEffect } from '@consta/uikit/__internal__/src/utils/state/onEventEffect';
import { resizeObservedAtom } from '@consta/uikit/__internal__/src/utils/state/resizeObservedAtom';
import {
  action,
  atom,
  AtomLike,
  computed,
  effect,
  onEvent,
} from '@reatom/core';

import { breakpointsAtom } from '##/modules/breakpoints';
import { reatomBoolean } from '##/primitives/reatomBoolean';

export const openLeftSideAtom = reatomBoolean();
export const openRightSideAtom = reatomBoolean();

export const distanseElementAtom = atom<HTMLDivElement | null>(null);
export const fieldElementAtom = atom<HTMLDivElement | null>(null);

export const headerHeightAtom = atom(0);

export const headerHeightAtomSet = action((value: number) =>
  headerHeightAtom.set(value),
);

export const leftSideScrollPositionAtom = atom(0);
export const leftSideDistanceToSearchAtom = computed(
  () => distanseElementAtom()?.offsetTop || 0,
);
export const leftSideFixedSearchFieldAtom = computed(
  () => leftSideScrollPositionAtom() > leftSideDistanceToSearchAtom(),
);
export const leftSideSearchFieldHeightAtom = computed(
  () => fieldElementAtom()?.clientHeight || 0,
);
export const leftSideDistanceHelperHeightAtom = computed(() =>
  leftSideFixedSearchFieldAtom() ? leftSideSearchFieldHeightAtom() : 0,
);

export const leftSideElAtom = atom<HTMLDivElement | null>(null);

export const leftSideScrollContainerAtom = atom<HTMLDivElement | null>(null);

export const leftSideScrollContainerScrollTopAtom = atom(0);

export const documentScrollTopAtom = atom(0);

export const headerElAtom = atom<null | HTMLDivElement>(null).extend(
  (target) => ({
    setElement: (el: HTMLDivElement) => {
      target.set(el);
    },
  }),
);

export const desktopHeaderHeightAtom = resizeObservedAtom(
  headerElAtom,
  (el) => el?.getBoundingClientRect().height || 0,
);

export const rightSideFixedAtom = computed(
  () => desktopHeaderHeightAtom() < documentScrollTopAtom(),
);

export const rightSideNegativeAddendHeightAtom = computed(() => {
  const desktopHeaderHeight = desktopHeaderHeightAtom();
  const documentScrollTop = documentScrollTopAtom();
  if (desktopHeaderHeight > documentScrollTop) {
    return desktopHeaderHeight - documentScrollTop;
  }
  return 0;
});

// effect(() => {
//   console.log(headerSizeAtom());
//   console.log(headerHeightAtom());
// });

export const leftSideScrollContainerScrollTopSetAction = action(() => {
  const scrollContainer = leftSideScrollContainerAtom();
  if (scrollContainer) {
    const value = scrollContainer.scrollTop;
    leftSideScrollContainerScrollTopAtom.set(value);
  } else {
    leftSideScrollContainerScrollTopAtom.set(0);
  }
});

breakpointsAtom.subscribe(() => {
  openLeftSideAtom.setFalse();
  openRightSideAtom.setFalse();
});

onEvent(document, 'scroll', () => {
  documentScrollTopAtom.set(document.documentElement.scrollTop);
});
