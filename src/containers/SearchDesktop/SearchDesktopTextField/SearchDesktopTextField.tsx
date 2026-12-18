import { IconSearchStroked } from '@consta/icons/IconSearchStroked';
import { TextField } from '@consta/uikit/TextField';
import { useDebounce } from '@consta/uikit/useDebounce';
import { wrap } from '@reatom/core';
import { useAction, useAtom } from '@reatom/react';
import React from 'react';

import {
  fieldElAtom,
  inputFocusedAtom,
  inputValueAtom,
  searchValueAtom,
} from '##/modules/search';

export const SearchDesktopTextField = () => {
  const [value] = useAtom(inputValueAtom);

  const setSearchValueAtomDebounced = useDebounce(searchValueAtom, 300);

  const onChange = useAction((value: string | null) => {
    inputValueAtom.set(value);
    if (value?.trim()) {
      setSearchValueAtomDebounced.set(value);
    } else {
      searchValueAtom.set(value);
    }
  });

  return (
    <TextField
      view="clear"
      leftSide={IconSearchStroked}
      placeholder="Компонент или статья"
      size="s"
      ref={wrap(fieldElAtom.setElement)}
      onFocus={useAction(inputFocusedAtom.setTrue)}
      value={value}
      onChange={onChange}
      withClearButton
    />
  );
};
