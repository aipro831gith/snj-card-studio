import { describe, expect, it } from 'vitest';
import { computeAutoZoomCoverScale, EXTERIOR_FILL_HEX } from '@/modules/photo-cropper/cropMath';

describe('cropMath rotation & exterior fill rule', () => {
  it('uses solid matte black #000000 exterior fill', () => {
    expect(EXTERIOR_FILL_HEX).toBe('#000000');
  });

  it('returns 1.0 scale at 0 degrees', () => {
    expect(computeAutoZoomCoverScale(0, 400, 300)).toBeCloseTo(1, 5);
  });

  it('scales up smoothly at 20 and 45 degrees so zero empty corners appear', () => {
    const s20 = computeAutoZoomCoverScale(20, 400, 300);
    const s45 = computeAutoZoomCoverScale(45, 400, 300);
    expect(s20).toBeGreaterThan(1.2);
    expect(s45).toBeGreaterThan(s20);
  });
});
