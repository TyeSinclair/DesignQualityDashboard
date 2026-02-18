import type { DataAdapter } from '@/types/adapter';
import type {
  MetricDefinition,
  MetricValue,
  SquadValue,
  DimensionMetadata,
} from '@/types/domain';

export class MockAdapter implements DataAdapter {
  async loadMetricDefinitions(): Promise<MetricDefinition[]> {
    return [
      {
        id: 'LP01',
        name: 'Quality Criteria Coverage',
        quadrant: 'leading-process',
        dimensions: ['usability', 'consistency', 'accessibility', 'clarity', 'coherence', 'performance', 'compliance'],
        measurementType: 'percentage',
        target: 80,
        description: 'Percentage of squads with defined quality criteria in acceptance criteria',
        howToMeasure: 'Sprint review audit',
        polarity: 'higher-is-better',
      },
      {
        id: 'LO01',
        name: 'Design System Adoption',
        quadrant: 'leading-outcome',
        dimensions: ['consistency'],
        measurementType: 'percentage',
        target: 85,
        description: 'Percentage of UI built with design system components',
        howToMeasure: 'Figma/code audit',
        polarity: 'higher-is-better',
      },
    ];
  }

  async loadMetricValues(): Promise<MetricValue[]> {
    const periods = ['2025-09', '2025-10', '2025-11', '2025-12', '2026-01', '2026-02'];
    return periods.flatMap(period => [
      { metricId: 'LP01', period, value: 70 + Math.random() * 20 },
      { metricId: 'LO01', period, value: 75 + Math.random() * 15 },
    ]);
  }

  async loadSquadValues(): Promise<SquadValue[]> {
    return [];
  }

  async loadDimensionMetadata(): Promise<DimensionMetadata[]> {
    return [
      {
        id: 'usability',
        name: 'Usability',
        description: 'Task success, efficiency, error rates',
        whyItMatters: 'Core measure of whether users can accomplish their goals',
      },
    ];
  }

  async loadSquadList(): Promise<string[]> {
    return [];
  }
}
