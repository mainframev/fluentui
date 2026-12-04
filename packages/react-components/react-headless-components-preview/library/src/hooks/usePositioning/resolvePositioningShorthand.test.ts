import { resolvePositioningShorthand } from './resolvePositioningShorthand';

describe('resolvePositioningShorthand', () => {
  it('resolves a position-align string', () => {
    expect(resolvePositioningShorthand('above-start')).toEqual({ position: 'above', align: 'start' });
  });

  it('defaults align to center', () => {
    expect(resolvePositioningShorthand('below')).toEqual({ position: 'below', align: 'center' });
  });

  it('returns an object as-is', () => {
    const options = { position: 'after', align: 'end' } as const;
    expect(resolvePositioningShorthand(options)).toBe(options);
  });

  it('resolves undefined to an empty object', () => {
    expect(resolvePositioningShorthand(undefined)).toEqual({});
  });

  it('resolves an unknown string to an empty object', () => {
    expect(resolvePositioningShorthand('nonsense' as never)).toEqual({});
  });
});
