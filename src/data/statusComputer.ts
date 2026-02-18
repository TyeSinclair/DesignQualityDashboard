import type { Status, Polarity } from '@/types/domain';
import { STATUS_THRESHOLDS } from '@/constants/status';

export function computeStatus(
  value: number,
  target: number,
  polarity: Polarity,
): Status {
  // Special case: target of 0 for lower-is-better (e.g. Regulatory Incident Rate)
  if (polarity === 'lower-is-better' && target === 0) {
    if (value === 0) return 'on-track';
    if (value <= 2) return 'at-risk';
    return 'off-track';
  }

  if (polarity === 'higher-is-better') {
    const ratio = value / target;
    if (ratio >= STATUS_THRESHOLDS.higherIsBetter.onTrack) return 'on-track';
    if (ratio >= STATUS_THRESHOLDS.higherIsBetter.atRisk) return 'at-risk';
    return 'off-track';
  }

  // lower-is-better: value should be at or below target
  const ratio = value / target;
  if (ratio <= STATUS_THRESHOLDS.lowerIsBetter.onTrack) return 'on-track';
  if (ratio <= STATUS_THRESHOLDS.lowerIsBetter.atRisk) return 'at-risk';
  return 'off-track';
}
