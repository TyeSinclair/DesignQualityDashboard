import type { DimensionMetadata, MetricDefinition, MetricValue, Dimension } from '@/types/domain';
import type { DimensionScore } from '@/types/computed';
import { normalise } from '@/utils/normaliser';
import { getPreviousPeriod } from '@/utils/periodUtils';

export class DimensionService {
  private metadata: DimensionMetadata[];
  private definitions: MetricDefinition[];
  private values: MetricValue[];

  constructor(
    metadata: DimensionMetadata[],
    definitions: MetricDefinition[],
    values: MetricValue[],
  ) {
    this.metadata = metadata;
    this.definitions = definitions;
    this.values = values;
  }

  getDimensions(): DimensionMetadata[] {
    return this.metadata;
  }

  getDimension(dimensionId: Dimension): DimensionMetadata | undefined {
    return this.metadata.find(d => d.id === dimensionId);
  }

  getDimensionScores(period: string): DimensionScore[] {
    const prevPeriod = getPreviousPeriod(period);

    return this.metadata.map(dim => {
      const metricsInDim = this.definitions.filter(d =>
        d.dimensions.includes(dim.id),
      );

      const currentScores = metricsInDim
        .map(def => {
          const val = this.values.find(
            v => v.metricId === def.id && v.period === period,
          );
          if (!val) return null;
          return normalise(val.value, def.target, def.measurementType, def.polarity);
        })
        .filter((s): s is number => s !== null);

      const prevScores = metricsInDim
        .map(def => {
          const val = this.values.find(
            v => v.metricId === def.id && v.period === prevPeriod,
          );
          if (!val) return null;
          return normalise(val.value, def.target, def.measurementType, def.polarity);
        })
        .filter((s): s is number => s !== null);

      const avgCurrent = currentScores.length > 0
        ? currentScores.reduce((a, b) => a + b, 0) / currentScores.length
        : 0;

      const avgPrev = prevScores.length > 0
        ? prevScores.reduce((a, b) => a + b, 0) / prevScores.length
        : null;

      return {
        dimension: dim.id,
        score: Math.round(avgCurrent * 10) / 10,
        previousScore: avgPrev !== null ? Math.round(avgPrev * 10) / 10 : null,
      };
    });
  }
}
