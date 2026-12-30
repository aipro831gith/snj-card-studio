import { describe, expect, it } from 'vitest';
import { formatCertId } from '@/shared/math/certId';

describe('certId 6-digit bijection', () => {
  it('generates 10,000 unique 6-digit IDs with 0% collisions', () => {
    const seen = new Set<string>();
    for (let i = 1; i <= 10_000; i++) {
      const id = formatCertId(i);
      expect(id).toMatch(/^\d{6}$/);
      expect(seen.has(id)).toBe(false);
      seen.add(id);
    }
    expect(seen.size).toBe(10_000);
  });
});
