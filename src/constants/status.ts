import type { Status } from '@/types/domain';

export interface StatusMeta {
  label: string;
  color: string;
  bgColor: string;
  textColor: string;
}

export const STATUS_META: Record<Status, StatusMeta> = {
  'on-track': {
    label: 'On Track',
    color: '#16A34A',
    bgColor: '#F0FDF4',
    textColor: '#15803D',
  },
  'at-risk': {
    label: 'At Risk',
    color: '#EAB308',
    bgColor: '#FEFCE8',
    textColor: '#A16207',
  },
  'off-track': {
    label: 'Off Track',
    color: '#DC2626',
    bgColor: '#FEF2F2',
    textColor: '#B91C1C',
  },
};

// Thresholds for computing status from value vs target
// For "higher is better": on-track >= 95% of target, at-risk >= 80%, off-track < 80%
// For "lower is better": on-track <= 105% of target, at-risk <= 120%, off-track > 120%
export const STATUS_THRESHOLDS = {
  higherIsBetter: {
    onTrack: 0.95,  // value >= 95% of target
    atRisk: 0.80,   // value >= 80% of target
  },
  lowerIsBetter: {
    onTrack: 1.05,  // value <= 105% of target
    atRisk: 1.20,   // value <= 120% of target
  },
};
