import type { MetricDefinition, MetricValue, Quadrant, Dimension } from '@/types/domain';
import type { MetricWithStatus } from '@/types/computed';
import { computeStatus } from '@/data/statusComputer';
import { computeTrend } from '@/utils/trendCalculator';
import { comparePeriods, getPreviousPeriod } from '@/utils/periodUtils';

export class MetricService {
  private definitions: MetricDefinition[];
  private values: MetricValue[];
  private valueIndex: Map<string, MetricValue[]>; // metricId -> sorted values

  constructor(definitions: MetricDefinition[], values: MetricValue[]) {
    this.definitions = definitions;
    this.values = values;
    this.valueIndex = new Map();

    for (const v of values) {
      if (!this.valueIndex.has(v.metricId)) {
        this.valueIndex.set(v.metricId, []);
      }
      this.valueIndex.get(v.metricId)!.push(v);
    }

    // Sort each metric's values by period
    for (const vals of this.valueIndex.values()) {
      vals.sort((a, b) => comparePeriods(a.period, b.period));
    }
  }

  getDefinitions(): MetricDefinition[] {
    return this.definitions;
  }

  getDefinition(metricId: string): MetricDefinition | undefined {
    return this.definitions.find(d => d.id === metricId);
  }

  getByQuadrant(quadrant: Quadrant): MetricDefinition[] {
    return this.definitions.filter(d => d.quadrant === quadrant);
  }

  getByDimension(dimension: Dimension): MetricDefinition[] {
    return this.definitions.filter(d => d.dimensions.includes(dimension));
  }

  getValues(metricId: string): MetricValue[] {
    return this.valueIndex.get(metricId) ?? [];
  }

  getValueForPeriod(metricId: string, period: string): MetricValue | undefined {
    return this.valueIndex.get(metricId)?.find(v => v.period === period);
  }

  getTimeSeries(metricId: string): MetricValue[] {
    return this.getValues(metricId);
  }

  getMetricWithStatus(metricId: string, period: string): MetricWithStatus | null {
    const def = this.getDefinition(metricId);
    if (!def) return null;

    const value = this.getValueForPeriod(metricId, period);
    if (!value) return null;

    const prevPeriod = getPreviousPeriod(period);
    const prevValue = this.getValueForPeriod(metricId, prevPeriod);

    return {
      metricId,
      period,
      value: value.value,
      target: def.target,
      status: computeStatus(value.value, def.target, def.polarity),
      trend: computeTrend(value.value, prevValue?.value ?? null, def.polarity),
      previousValue: prevValue?.value ?? null,
    };
  }

  getAllMetricsWithStatus(period: string): MetricWithStatus[] {
    return this.definitions
      .map(d => this.getMetricWithStatus(d.id, period))
      .filter((m): m is MetricWithStatus => m !== null);
  }

  getSparklineData(metricId: string, lastN: number = 6): number[] {
    const vals = this.getValues(metricId);
    return vals.slice(-lastN).map(v => v.value);
  }

  getAllValues(): MetricValue[] {
    return this.values;
  }
}
