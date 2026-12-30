import { describe, expect, it } from 'vitest';
import { calculateKaratSplit, parseKaratInput } from '@/shared/math/karatSplit';

describe('karatSplit (10000 basis points)', () => {
  it('matches the worked 18.13K example from 03B_FEATURE_LOGIC_CATALOG.md', () => {
    const res = calculateKaratSplit(18.13);
    expect(res.karatDisplay).toBe('18.13K');
    expect(res.goldPct).toBe('75.54');
    expect(res.silverPct).toBe('6.12');
    expect(res.copperPct).toBe('15.90');
    expect(res.otherPct).toBe('2.44');
    const sum =
      Number(res.goldPct) +
      Number(res.silverPct) +
      Number(res.copperPct) +
      Number(res.otherPct);
    expect(sum.toFixed(2)).toBe('100.00');
  });

  it('matches the 22K EARS test example', () => {
    const res = calculateKaratSplit(22);
    expect(res.karatDisplay).toBe('22K');
    expect(res.goldPct).toBe('91.67');
    expect(res.silverPct).toBe('2.08');
    expect(res.copperPct).toBe('5.41');
    expect(res.otherPct).toBe('0.84');
    const sum =
      Number(res.goldPct) +
      Number(res.silverPct) +
      Number(res.copperPct) +
      Number(res.otherPct);
    expect(sum.toFixed(2)).toBe('100.00');
  });

  it('handles 24K pure gold', () => {
    const res = calculateKaratSplit(24);
    expect(res.goldPct).toBe('100.00');
    expect(res.silverPct).toBe('0.00');
    expect(res.copperPct).toBe('0.00');
    expect(res.otherPct).toBe('0.00');
  });

  it('parses inputs with or without trailing K', () => {
    expect(parseKaratInput('18.13K')).toBe(18.13);
    expect(parseKaratInput('22k')).toBe(22);
    expect(parseKaratInput('0')).toBeNull();
    expect(parseKaratInput('25')).toBeNull();
  });
});
