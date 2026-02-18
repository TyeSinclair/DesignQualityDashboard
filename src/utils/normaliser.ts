import type { MeasurementType, Polarity } from '@/types/domain';

export interface NormalisationConfig {
  percentageRange?: [number, number]; // default [0, 100]
  scoreMax?: number;                   // overrides auto-detection
  countBaseline?: number;              // target value for count metrics
}

const DEFAULT_CONFIG: NormalisationConfig = {
  percentageRange: [0, 100],
};

export function normalise(
  value: number,
  target: number,
  measurementType: MeasurementType,
  polarity: Polarity,
  config: NormalisationConfig = DEFAULT_CONFIG,
): number {
  let score: number;

  switch (measurementType) {
    case 'percentage': {
      const [min, max] = config.percentageRange ?? [0, 100];
      score = ((value - min) / (max - min)) * 100;
      break;
    }
    case 'score_5': {
      const max = config.scoreMax ?? 5;
      score = (value / max) * 100;
      break;
    }
    case 'score_7': {
      const max = config.scoreMax ?? 7;
      score = (value / max) * 100;
      break;
    }
    case 'score_100': {
      score = value; // already 0-100
      break;
    }
    case 'count': {
      const baseline = config.countBaseline ?? target;
      if (baseline === 0) {
        // For zero-target counts (e.g. incidents), invert: 0 = 100, more = worse
        score = Math.max(0, 100 - value * 20);
      } else if (polarity === 'lower-is-better') {
        // Lower is better: being at target = 100, double target = 0
        score = Math.max(0, Math.min(100, ((2 * baseline - value) / baseline) * 50));
      } else {
        score = Math.min(100, (value / baseline) * 100);
      }
      break;
    }
    default:
      score = value;
  }

  return Math.max(0, Math.min(100, Math.round(score * 10) / 10));
}
