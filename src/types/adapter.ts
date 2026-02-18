import type { MetricDefinition, MetricValue, SquadValue, DimensionMetadata } from './domain';

export interface DataAdapter {
  loadMetricDefinitions(): Promise<MetricDefinition[]>;
  loadMetricValues(): Promise<MetricValue[]>;
  loadSquadValues(): Promise<SquadValue[]>;
  loadDimensionMetadata(): Promise<DimensionMetadata[]>;
  loadSquadList(): Promise<string[]>;
}
