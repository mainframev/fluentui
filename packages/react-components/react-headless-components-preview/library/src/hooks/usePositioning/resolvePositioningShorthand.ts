import { resolvePositioningShorthand as resolveV9PositioningShorthand } from '@fluentui/react-positioning';
import type { PositioningProps, PositioningShorthand } from './types';

/** Resolves a positioning shorthand; unknown strings resolve to `{}`. */
export const resolvePositioningShorthand = (
  shorthand: PositioningShorthand | undefined | null,
): Readonly<PositioningProps> => resolveV9PositioningShorthand(shorthand) ?? {};
