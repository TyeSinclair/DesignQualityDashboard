import type { Quadrant, Status, Trend, Dimension } from './domain';

export interface QuadrantSummary {
  quadrant: Quadrant;
  totalMetrics: number;
  onTrack: number;
  atRisk: number;
  offTrack: number;
}

export interface DimensionScore {
  dimension: Dimension;
  score: number; // normalised 0-100
  previousScore: number | null;
}

export interface AlertItem {
  metricId: string;
  metricName: string;
  quadrant: Quadrant;
  status: Status;
  value: number;
  target: number;
  trend: Trend;
}

export interface MetricWithStatus {
  metricId: string;
  period: string;
  value: number;
  target: number;
  status: Status;
  trend: Trend;
  previousValue: number | null;
}
