import type { Trend, Polarity } from '@/types/domain';

const STABLE_THRESHOLD = 0.02; // < 2% change = stable

export function computeTrend(
  currentValue: number,
  previousValue: number | null,
  polarity: Polarity,
): Trend {
  if (previousValue === null || previousValue === 0) return 'stable';

  const changeRatio = (currentValue - previousValue) / Math.abs(previousValue);

  if (Math.abs(changeRatio) < STABLE_THRESHOLD) return 'stable';

  if (polarity === 'higher-is-better') {
    return changeRatio > 0 ? 'up' : 'down';
  }
  // lower-is-better: decrease is good (up), increase is bad (down)
  return changeRatio < 0 ? 'up' : 'down';
}
