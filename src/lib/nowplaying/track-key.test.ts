import { describe, it, expect } from 'vitest';
import { trackKeyOf } from './track-key';

describe('track key', () => {
  it('keeps the recipe the play log is keyed by', async () => {
    // sha256("idles\0gift horse"), first 32 hex characters.
    expect(await trackKeyOf({ artist: 'Idles', title: 'Gift Horse' })).toBe('627973bd33eb1b20feb738ed69e83a09');
    expect(await trackKeyOf({ artist: 'IDLES', title: 'gift horse' })).toBe('627973bd33eb1b20feb738ed69e83a09');
  });
});
