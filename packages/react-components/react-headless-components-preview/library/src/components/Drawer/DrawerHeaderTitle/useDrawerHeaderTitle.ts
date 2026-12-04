'use client';

import type * as React from 'react';
import { slot } from '@fluentui/react-utilities';

import { useDialogContext } from '../../Dialog';
import type { DrawerHeaderTitleProps, DrawerHeaderTitleState } from './DrawerHeaderTitle.types';

/**
 * Returns the state for a DrawerHeaderTitle component, given its props and ref.
 */
export const useDrawerHeaderTitle = (
  props: DrawerHeaderTitleProps,
  ref: React.Ref<HTMLDivElement>,
): DrawerHeaderTitleState => {
  // `children` stays in `rest` so a root render function still reaches the root slot.
  const { heading, action, ...rest } = props;
  const { children } = props;
  const { dialogTitleId: headingId } = useDialogContext();

  const state: DrawerHeaderTitleState = {
    components: {
      root: 'div',
      heading: 'h2',
      action: 'div',
    },

    root: slot.always(
      {
        ref,
        ...rest,
      },
      { elementType: 'div' },
    ),
    heading: slot.optional(heading, {
      defaultProps: {
        children,
      },
      renderByDefault: true,
      elementType: 'h2',
    }),
    action: slot.optional(action, {
      elementType: 'div',
    }),
  };

  // Inside a Dialog the heading id must match `dialogTitleId`, so the surface's `aria-labelledby` doesn't dangle.
  if (state.heading && headingId) {
    state.heading.id = headingId;
  }

  return state;
};
