'use client';

import { useARIAButtonProps } from '@fluentui/react-aria';
import {
  applyTriggerPropsToChildren,
  getTriggerChild,
  getReactElementRef,
  useEventCallback,
} from '@fluentui/react-utilities';
import type * as React from 'react';
import { useDialogContext, useDialogSurfaceContext } from '../dialogContext';
import type { DialogTriggerProps, DialogTriggerState } from './DialogTrigger.types';

/**
 * Create the state required to render DialogTrigger.
 * Clones the single child component and adds click handling to open or close the dialog.
 *
 * @param props - props from this instance of DialogTrigger
 */
export const useDialogTrigger = (props: DialogTriggerProps): DialogTriggerState => {
  const isInsideSurface = useDialogSurfaceContext();
  const { children, action = isInsideSurface ? 'close' : 'open', disableButtonEnhancement = false } = props;

  const child = getTriggerChild(children);
  const requestOpenChange = useDialogContext().requestOpenChange;

  const handleClick = useEventCallback((event: React.MouseEvent) => {
    (child?.props as { onClick?: React.MouseEventHandler })?.onClick?.(event);
    if (!event.isDefaultPrevented()) {
      requestOpenChange({
        event,
        type: 'triggerClick',
        open: action === 'open',
      });
    }
  });

  const triggerChildProps = {
    ...child?.props,
    ref: getReactElementRef<HTMLAnchorElement & HTMLButtonElement & HTMLDivElement>(child),
    onClick: handleClick,
    'aria-haspopup': action === 'open' ? ('dialog' as const) : undefined,
  };

  const ariaButtonProps = useARIAButtonProps(
    child?.type === 'button' || child?.type === 'a' ? child.type : 'div',
    triggerChildProps,
  );

  return {
    children: applyTriggerPropsToChildren(children, disableButtonEnhancement ? triggerChildProps : ariaButtonProps),
  };
};
