import { IconSearchStroked } from '@consta/icons/IconSearchStroked';
import { factoryComponent } from '@consta/uikit/__internal__/src/utils/state';
import { TextField } from '@consta/uikit/TextField';
import { effect, wrap } from '@reatom/core';
import React, { memo } from 'react';

import { breakpointsAtom } from '##/modules/breakpoints';
import {
  fieldElAtom,
  fieldInputElAtom,
  handleChangeAction,
  inputFocusedAtom,
  inputValueAtom,
} from '##/modules/search';

export const SearchTextField = memo(
  factoryComponent<HTMLDivElement, { className?: string }>(() => {
    effect(() => {
      !breakpointsAtom().m && fieldInputElAtom()?.focus();
    });
    return function ({ className }) {
      return (
        <TextField
          view="clear"
          leftSide={IconSearchStroked}
          placeholder="Компонент или статья"
          size="s"
          ref={wrap(fieldElAtom.setElement)}
          inputRef={wrap(fieldInputElAtom.setElement)}
          onFocus={wrap(inputFocusedAtom.setTrue)}
          value={inputValueAtom()}
          onChange={wrap(handleChangeAction)}
          withClearButton
          className={className}
        />
      );
    };
  }),
);
