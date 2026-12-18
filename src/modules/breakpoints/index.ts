import { getLastPoint, useBreakpoints } from '@consta/uikit/useBreakpoints';
import { atom, computed } from '@reatom/core';

export type Breakpoint = 'xs' | 's' | 'm' | 'l';

export const breakpoints: Record<Breakpoint, number> = {
  xs: 0,
  s: 768,
  m: 1254,
  l: 1440,
};

export const breakpointsAtom = atom<Record<Breakpoint, boolean>>({
  xs: true,
  s: false,
  m: false,
  l: false,
});

export const lastBreakpointAtom = computed(
  () => getLastPoint(breakpointsAtom()) || 'xs',
);

export const useBreakpointsSubscriber = () => {
  breakpointsAtom.set(useBreakpoints({ map: breakpoints, isActive: true }));
};
