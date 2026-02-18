import type { SquadValue } from '@/types/domain';

export class SquadService {
  private squadValues: SquadValue[];
  private squads: string[];
  private metricsWithSquadData: Set<string>;

  constructor(squadValues: SquadValue[], squads: string[]) {
    this.squadValues = squadValues;
    this.squads = squads;
    this.metricsWithSquadData = new Set(squadValues.map(v => v.metricId));
  }

  getSquadList(): string[] {
    return this.squads;
  }

  hasSquadData(metricId: string): boolean {
    return this.metricsWithSquadData.has(metricId);
  }

  getSquadBreakdown(metricId: string, period: string): SquadValue[] {
    return this.squadValues.filter(
      v => v.metricId === metricId && v.period === period,
    );
  }

  getSquadValuesForMetric(metricId: string): SquadValue[] {
    return this.squadValues.filter(v => v.metricId === metricId);
  }

  getSquadMetricIds(): string[] {
    return [...this.metricsWithSquadData];
  }
}
