import type { MeasurementType } from '@/types/domain';

export function formatMetricValue(value: number, measurementType: MeasurementType): string {
  switch (measurementType) {
    case 'percentage':
      return `${Math.round(value * 10) / 10}%`;
    case 'score_5':
      return `${(Math.round(value * 10) / 10).toFixed(1)}/5`;
    case 'score_7':
      return `${(Math.round(value * 10) / 10).toFixed(1)}/7`;
    case 'score_100':
      return `${Math.round(value)}`;
    case 'count':
      return `${Math.round(value)}`;
    default:
      return String(value);
  }
}

export function formatPercentChange(current: number, previous: number): string {
  if (previous === 0) return 'N/A';
  const change = ((current - previous) / Math.abs(previous)) * 100;
  const sign = change >= 0 ? '+' : '';
  return `${sign}${Math.round(change * 10) / 10}%`;
}

export function formatTarget(target: number, measurementType: MeasurementType): string {
  return formatMetricValue(target, measurementType);
}
