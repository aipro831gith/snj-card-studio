import type { KaratSplitResult } from '@/shared/contracts';

/**
 * Pure 10000 basis-points Karat -> Gold / 25% Silver / 65% Copper / 10% Other engine.
 * Avoids IEEE-754 floating-point drift so the 4 metals always sum to exactly 100.00%.
 */
export function parseKaratInput(raw: string | number): number | null {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) && raw > 0 && raw <= 24 ? raw : null;
  }
  const cleaned = raw.trim().replace(/[kK]$/g, '').trim();
  if (!cleaned) return null;
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num <= 0 || num > 24) return null;
  return num;
}

function formatBasisPoints(bp: number): string {
  return (bp / 100).toFixed(2);
}

export function calculateKaratSplit(karat: number): KaratSplitResult {
  if (!Number.isFinite(karat) || karat <= 0 || karat > 24) {
    throw new Error(`Invalid karat value: ${karat}. Must be between 0 (exclusive) and 24.`);
  }

  const goldBp = Math.round((karat / 24) * 10000);
  const remainingBp = 10000 - goldBp;
  const silverBp = Math.round(remainingBp * 0.25);
  const copperBp = Math.round(remainingBp * 0.65);
  const otherBp = remainingBp - (silverBp + copperBp);

  const karatFormatted = Number.isInteger(karat)
    ? `${karat}K`
    : `${Number(karat.toFixed(2))}K`;

  return {
    karatDisplay: karatFormatted,
    goldPct: formatBasisPoints(goldBp),
    silverPct: formatBasisPoints(silverBp),
    copperPct: formatBasisPoints(copperBp),
    otherPct: formatBasisPoints(otherBp),
    totalBasisPoints: 10000,
  };
}
