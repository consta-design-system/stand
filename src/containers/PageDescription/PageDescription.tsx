import { MDXComponents } from 'mdx/types';
import React from 'react';

import { components } from '##/typography';
import { P } from '##/typography/P';

type LibDescriptionProps = {
  description?:
    | ((props: { components?: MDXComponents }) => React.JSX.Element)
    | string;
};

export const PageDescription = (props: LibDescriptionProps) => {
  const { description } = props;

  if (!description) {
    return null;
  }

  if (typeof description === 'string') {
    return <P>{description}</P>;
  }

  const Component = description;
  return <Component components={components} />;
};
