import { Space } from '@consta/uikit/MixSpace';
import { TextPropSize, textPropSize } from '@consta/uikit/Text';
import { Atom, atom, AtomLike, computed } from '@reatom/core';

import { Breakpoint, lastBreakpointAtom } from '##/modules/breakpoints';

type Gap = Exclude<Space, 0 | 'auto'>;

const gapSizeMMap: Record<Gap, Gap> = {
  '3xs': '3xs',
  '2xs': '2xs',
  'xs': 'xs',
  's': 's',
  'm': 'm',
  'l': 'l',
  'xl': 'xl',
  '2xl': '2xl',
  '3xl': '3xl',
  '4xl': '4xl',
  '5xl': '5xl',
  '6xl': '6xl',
};

const gapSizeSMap: Record<Gap, Gap> = {
  '3xs': '3xs',
  '2xs': '3xs',
  'xs': '2xs',
  's': 'xs',
  'm': 's',
  'l': 'm',
  'xl': 'l',
  '2xl': 'xl',
  '3xl': '2xl',
  '4xl': '3xl',
  '5xl': '4xl',
  '6xl': '5xl',
};

const textSizeMMap: Record<TextPropSize, TextPropSize> = {
  '2xs': '2xs',
  'xs': 'xs',
  's': 's',
  'm': 'm',
  'l': 'l',
  'xl': 'xl',
  '2xl': '2xl',
  '3xl': '3xl',
  '4xl': '4xl',
  '5xl': '5xl',
  '6xl': '6xl',
};

const textSizeSMap: Record<TextPropSize, TextPropSize> = {
  '2xs': '2xs',
  'xs': 'xs',
  's': 'xs',
  'm': 's',
  'l': 'm',
  'xl': 'l',
  '2xl': 'xl',
  '3xl': '2xl',
  '4xl': '3xl',
  '5xl': '4xl',
  '6xl': '5xl',
};

const sizeMap: Record<Breakpoint, Record<TextPropSize, TextPropSize>> = {
  'xs': textSizeSMap,
  's': textSizeMMap,
  'm': textSizeMMap,
  'l': textSizeMMap,
  'xl': textSizeMMap,
  '2xl': textSizeMMap,
  '3xl': textSizeMMap,
};

const gapMap: Record<Breakpoint, Record<Gap, Gap>> = {
  'xs': gapSizeSMap,
  's': gapSizeMMap,
  'm': gapSizeMMap,
  'l': gapSizeMMap,
  'xl': gapSizeMMap,
  '2xl': gapSizeMMap,
  '3xl': gapSizeMMap,
};

const getSpaceFromDimension = (space: Space, breakpoint: Breakpoint): Space => {
  if (space === 'auto' || space === 0) {
    return space;
  }
  return gapMap[breakpoint][space];
};

const createGapMap = (breakpoint: Breakpoint) => {
  const gapMap: Record<string, string> = {};
  Object.keys(gapSizeMMap).forEach((key) => {
    const copyKey = key as Gap;
    gapMap[`--lazy-docs-gap-${copyKey}`] = `var(--space-${getSpaceFromDimension(
      copyKey,
      breakpoint,
    )})`;
  });
  return gapMap;
};

const createSizeMap = (breakpoint: Breakpoint) => {
  const sizeMap: Record<string, string> = {};
  Object.keys(textSizeMMap).forEach((key) => {
    const copyKey = key as Gap;
    sizeMap[`--lazy-docs-size-${copyKey}`] =
      `var(--size-text-${getSpaceFromDimension(copyKey, breakpoint)})`;
  });
  return sizeMap;
};

export const gapMapAtom = computed(() => createGapMap(lastBreakpointAtom()));

export const sizeMapAtom = computed(() => createSizeMap(lastBreakpointAtom()));

const createSizeAtomMapFabric = () => {
  const map = {} as Record<TextPropSize, AtomLike<TextPropSize>>;
  for (let index = 0; index < textPropSize.length; index++) {
    const size = textPropSize[index];
    map[size] = computed(() => sizeMap[lastBreakpointAtom()][size]);
  }

  return map;
};

const createSpaceAtomMapFabric = () => {
  const map = {} as Record<Gap, AtomLike<Gap>>;
  const gaps = [
    'm',
    '3xs',
    '2xs',
    'xs',
    's',
    'l',
    'xl',
    '2xl',
    '3xl',
    '4xl',
    '5xl',
    '6xl',
  ] as const;
  for (let index = 0; index < gaps.length; index++) {
    const gap = gaps[index];
    map[gap] = computed(() => gapMap[lastBreakpointAtom()][gap]);
  }
  return map;
};

export const sizeAtomMapFabric = createSizeAtomMapFabric();
export const gapAtomMapFabric = createSpaceAtomMapFabric();
