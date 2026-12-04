import type * as React from 'react';
import type { TriggerProps } from '@fluentui/react-utilities';

export type DialogTriggerAction = 'open' | 'close';

export type DialogTriggerProps = TriggerProps & {
  /**
   * Explicitly declare if the trigger is responsible for opening or closing the dialog.
   *
   * If `DialogTrigger` is outside `DialogSurface` it defaults to `'open'`.
   * If `DialogTrigger` is inside `DialogSurface` it defaults to `'close'`.
   */
  action?: DialogTriggerAction;

  /**
   * Disable ARIA button enhancement on the trigger.
   * @default false
   */
  disableButtonEnhancement?: boolean;
};

export type DialogTriggerState = {
  children: React.ReactElement | null;
};
