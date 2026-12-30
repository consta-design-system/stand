import { Text } from '@consta/uikit/Text';
import React, { useRef } from 'react';

import { CopyButton } from '##/components/CopyButton';
import { useHeader } from '##/hooks/useHeader';

import { cnH } from '../H';

export const H2 = (props: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { children, style, className, ...otherProps } = props;

  const ref = useRef<HTMLHeadingElement>(null);
  const { id } = useHeader(children, ref);

  return (
    <Text
      {...otherProps}
      ref={ref}
      className={cnH(null, className)}
      id={props.id ?? id}
      as="h2"
      weight="bold"
      style={{
        ...style,
        ['--h-size' as string]: `var(--lazy-docs-size-2xl)`,
      }}
    >
      <CopyButton href={`#${id}`} className={cnH('CopyButton')} />
      {children}
    </Text>
  );
};
