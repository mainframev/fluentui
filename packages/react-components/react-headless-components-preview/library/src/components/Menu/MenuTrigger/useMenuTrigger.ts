'use client';

import * as React from 'react';
import { useMenuTriggerBase_unstable } from '@fluentui/react-menu';
import { useFluent_unstable as useFluent } from '@fluentui/react-shared-contexts';
import { isHTMLElement } from '@fluentui/react-utilities';
import { useMenuContext } from '../menuContext';
import { toDataAttributeValue } from '../../../utils';
import type { MenuTriggerProps, MenuTriggerState } from '@fluentui/react-menu';

type TriggerChildProps = {
  'data-open'?: string;
  // eslint-disable-next-line @nx/workspace-consistent-callback-type -- can't change type of existing callback
  onContextMenu?: React.MouseEventHandler<HTMLElement>;
};

/**
 * Mirrors the `isTargetDisabled` check used inside `@fluentui/react-menu`'s
 * `useMenuTriggerBase_unstable` onContextMenu handler. Kept local because the
 * helper is not exported by `@fluentui/react-menu`.
 */
const isTargetDisabled = (event: React.SyntheticEvent): boolean => {
  const target = event.target;
  if (!isHTMLElement(target)) {
    return false;
  }
  return target.hasAttribute('disabled') || target.getAttribute('aria-disabled') === 'true';
};

const FIRST_MENU_ITEM_SELECTOR =
  ':is([role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]):not([aria-disabled="true"])';

export const useMenuTrigger = (props: MenuTriggerProps): MenuTriggerState => {
  const menuPopoverRef = useMenuContext(ctx => ctx.menuPopoverRef);

  const focusFirst = React.useCallback(() => {
    const firstFocusable = menuPopoverRef.current?.querySelector<HTMLElement>(FIRST_MENU_ITEM_SELECTOR);
    firstFocusable?.focus();
  }, [menuPopoverRef]);

  const baseState = useMenuTriggerBase_unstable({ ...props, focusFirst });
  const open = useMenuContext(ctx => ctx.open);
  const openOnContext = useMenuContext(ctx => ctx.openOnContext);
  const setOpen = useMenuContext(ctx => ctx.setOpen);
  const { targetDocument } = useFluent();

  const pendingPointerUpRef = React.useRef<(() => void) | undefined>(undefined);
  React.useEffect(() => () => pendingPointerUpRef.current?.(), []);

  if (!baseState.children || !React.isValidElement(baseState.children)) {
    return baseState;
  }

  const child = baseState.children as React.ReactElement<TriggerChildProps>;
  const overrideProps: TriggerChildProps = {
    'data-open': toDataAttributeValue(open),
  };

  if (openOnContext && targetDocument) {
    const consumerChild = props.children as React.ReactElement<TriggerChildProps> | undefined;
    const consumerOnContextMenu = React.isValidElement(consumerChild) ? consumerChild.props.onContextMenu : undefined;

    overrideProps.onContextMenu = (event: React.MouseEvent<HTMLElement>) => {
      consumerOnContextMenu?.(event);

      if (isTargetDisabled(event) || event.isDefaultPrevented()) {
        return;
      }

      event.preventDefault();
      const nativeEvent = event.nativeEvent;
      pendingPointerUpRef.current?.();
      pendingPointerUpRef.current = undefined;

      const fire = () =>
        setOpen(nativeEvent as unknown as React.MouseEvent<HTMLElement>, {
          open: true,
          type: 'menuTriggerContextMenu',
          event: nativeEvent as unknown as React.MouseEvent<HTMLElement>,
        });

      // Keyboard context menus (Menu key, Shift+F10) and platforms that fire `contextmenu` after the button is released
      // (Windows) have no trailing pointerup: open now. While the secondary button is still down (macOS, Linux), wait for
      // its pointerup so popover="auto" light dismiss doesn't treat it as an outside click.
      // eslint-disable-next-line no-bitwise -- `buttons` is a bitmask; 2 is the secondary button
      if (event.button !== 2 || (event.buttons & 2) === 0) {
        fire();
        return;
      }

      const onPointerUp = () => {
        pendingPointerUpRef.current = undefined;
        fire();
      };
      targetDocument.addEventListener('pointerup', onPointerUp, { once: true, capture: true });
      pendingPointerUpRef.current = () =>
        targetDocument.removeEventListener('pointerup', onPointerUp, { capture: true });
    };
  }

  return {
    ...baseState,
    children: React.cloneElement(child, overrideProps),
  };
};
