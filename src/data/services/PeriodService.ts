import type { MetricValue } from '@/types/domain';
import { sortPeriods } from '@/utils/periodUtils';

export class PeriodService {
  private periods: string[];

  constructor(metricValues: MetricValue[]) {
    this.periods = sortPeriods([...new Set(metricValues.map(v => v.period))]);
  }

  getAvailablePeriods(): string[] {
    return this.periods;
  }

  getLatestPeriod(): string {
    return this.periods[this.periods.length - 1];
  }

  getLastNPeriods(n: number): string[] {
    return this.periods.slice(-n);
  }
}
