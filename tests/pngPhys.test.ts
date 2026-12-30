import { describe, expect, it } from 'vitest';
import { injectPngPhys, readPngPhys } from '@/shared/export/pngPhys';

// Minimal valid PNG header: 8-byte signature + 13-byte IHDR chunk + empty IEND chunk
const MINIMAL_PNG = new Uint8Array([
  137, 80, 78, 71, 13, 10, 26, 10,
  0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0, 144, 119, 83, 222,
  0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130,
]);

describe('pngPhys W3C pHYs injector', () => {
  it('injects 1200 DPI (47244 px/m) pHYs metadata', () => {
    const tagged = injectPngPhys(MINIMAL_PNG, 47244);
    expect(readPngPhys(tagged)).toEqual({ x: 47244, y: 47244, unit: 1 });
  });

  it('replaces existing pHYs chunk with 720 DPI (28346 px/m)', () => {
    const once = injectPngPhys(MINIMAL_PNG, 47244);
    const twice = injectPngPhys(once, 28346);
    expect(readPngPhys(twice)).toEqual({ x: 28346, y: 28346, unit: 1 });
    expect(twice.length).toBe(once.length);
  });
});
