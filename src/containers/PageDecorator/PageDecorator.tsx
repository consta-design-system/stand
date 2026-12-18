import { useAtom } from '@reatom/react';
import React from 'react';

import { useStand } from '##/containers/StandPage/helpers';
import { currentThemeAtom } from '##/modules/theme';

type PageDecoratorProps = {
  children: React.ReactElement;
  type?: 'default' | 'variants';
  className?: string;
  style?: React.CSSProperties;
};

export const PageDecorator = (props: PageDecoratorProps) => {
  const { children } = props;
  const stand = useStand();
  const [theme] = useAtom(currentThemeAtom);

  const decorator = stand?.lib.standPageDecoration;

  if (decorator) {
    return decorator({
      children,
      theme,
    });
  }

  return children;
};
