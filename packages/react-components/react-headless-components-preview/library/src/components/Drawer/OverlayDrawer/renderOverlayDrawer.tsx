/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import { DrawerProvider } from '@fluentui/react-drawer';
import type { DrawerContextValue } from '@fluentui/react-drawer';
import { assertSlots } from '@fluentui/react-utilities';
import type { JSXElement } from '@fluentui/react-utilities';

import type { OverlayDrawerInternalSlots, OverlayDrawerState } from './OverlayDrawer.types';

/**
 * Renders the final JSX of the OverlayDrawer component, given the state.
 */
export const renderOverlayDrawer = (state: OverlayDrawerState, contextValue: DrawerContextValue): JSXElement => {
  assertSlots<OverlayDrawerInternalSlots>(state);

  return (
    <DrawerProvider value={contextValue}>
      <state.dialog>
        <state.root />
      </state.dialog>
    </DrawerProvider>
  );
};
