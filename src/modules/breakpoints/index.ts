import { getLastPoint, useBreakpoints } from '@consta/uikit/useBreakpoints';
import { atom, computed } from '@reatom/core';

export type Breakpoint = 'xs' | 's' | 'm' | 'l' | 'xl' | '2xl' | '3xl' | '4xl';

export const breakpoints: Record<Breakpoint, number> = {
  'xs': 0,
  's': 768,
  'm': 1280,
  'l': 1440,
  'xl': 1680,
  '2xl': 1800,
  '3xl': 1920,
  '4xl': 2560,
};

export const breakpointsAtom = atom<Record<Breakpoint, boolean>>({
  'xs': true,
  's': false,
  'm': false,
  'l': false,
  'xl': false,
  '2xl': false,
  '3xl': false,
  '4xl': false,
});

export const lastBreakpointAtom = computed(
  () => getLastPoint(breakpointsAtom()) || 'xs',
);

export const useBreakpointsSubscriber = () => {
  breakpointsAtom.set(useBreakpoints({ map: breakpoints, isActive: true }));
};
