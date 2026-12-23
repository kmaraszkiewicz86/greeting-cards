import { describe, expect, it } from 'vitest';
import { getPageLoader } from './pages';

describe('getPageLoader', () => {
  it('uses the Christmas card for the Christmas URL with or without a trailing slash', () => {
    // Compare the registered loaders for both supported Christmas paths.
    const christmas = getPageLoader('/christmas');
    expect(christmas).toBeTypeOf('function');
    expect(getPageLoader('/christmas/')).toBe(christmas);
  });

  it('returns no loader for the root or an unregistered occasion', () => {
    // Verify that the root and unknown paths reach the missing page state.
    expect(getPageLoader('/')).toBeUndefined();
    expect(getPageLoader('/birthday')).toBeUndefined();
  });
});
