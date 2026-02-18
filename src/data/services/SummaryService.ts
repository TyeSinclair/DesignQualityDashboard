import type { MetricDefinition, MetricValue, Quadrant } from '@/types/domain';
import type { QuadrantSummary, AlertItem } from '@/types/computed';
import { computeStatus } from '@/data/statusComputer';
import { computeTrend } from '@/utils/trendCalculator';
import { getPreviousPeriod } from '@/utils/periodUtils';
import { QUADRANT_ORDER } from '@/constants/quadrants';

export class SummaryService {
  private definitions: MetricDefinition[];
  private values: MetricValue[];

  constructor(definitions: MetricDefinition[], values: MetricValue[]) {
    this.definitions = definitions;
    this.values = values;
  }

  getQuadrantSummary(period: string): QuadrantSummary[] {
    return QUADRANT_ORDER.map(quadrant => {
      const metrics = this.definitions.filter(d => d.quadrant === quadrant);
      let onTrack = 0;
      let atRisk = 0;
      let offTrack = 0;

      for (const def of metrics) {
        const val = this.values.find(
          v => v.metricId === def.id && v.period === period,
        );
        if (!val) continue;

        const status = computeStatus(val.value, def.target, def.polarity);
        if (status === 'on-track') onTrack++;
        else if (status === 'at-risk') atRisk++;
        else offTrack++;
      }

      return {
        quadrant: quadrant as Quadrant,
        totalMetrics: metrics.length,
        onTrack,
        atRisk,
        offTrack,
      };
    });
  }

  getAlerts(period: string): AlertItem[] {
    const prevPeriod = getPreviousPeriod(period);
    const alerts: AlertItem[] = [];

    for (const def of this.definitions) {
      const val = this.values.find(
        v => v.metricId === def.id && v.period === period,
      );
      if (!val) continue;

      const status = computeStatus(val.value, def.target, def.polarity);
      if (status === 'on-track') continue;

      const prevVal = this.values.find(
        v => v.metricId === def.id && v.period === prevPeriod,
      );

      alerts.push({
        metricId: def.id,
        metricName: def.name,
        quadrant: def.quadrant,
        status,
        value: val.value,
        target: def.target,
        trend: computeTrend(val.value, prevVal?.value ?? null, def.polarity),
      });
    }

    // Sort: off-track first, then at-risk
    return alerts.sort((a, b) => {
      const priority = { 'off-track': 0, 'at-risk': 1, 'on-track': 2 };
      return priority[a.status] - priority[b.status];
    });
  }
}
