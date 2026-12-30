/**
 * Format-preserving 6-digit bijection over [0, 999999].
 * Uses an affine permutation coprime with 1,000,000 so it has
 * mathematically guaranteed 0% collisions across all 1,000,000 values.
 *
 * gcd(137519, 1000000) === 1 (odd and not divisible by 5).
 */
const MOD = 1_000_000;
const MULT = 137_519;
const INC = 524_287;

export function feistelPermute6Digit(counter: number): number {
  const normalized = ((Math.trunc(counter) % MOD) + MOD) % MOD;
  return (normalized * MULT + INC) % MOD;
}

export function formatCertId(counter: number): string {
  return String(feistelPermute6Digit(counter)).padStart(6, '0');
}
