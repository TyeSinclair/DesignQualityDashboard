export type Quadrant =
  | 'leading-process'
  | 'leading-outcome'
  | 'lagging-process'
  | 'lagging-outcome';

export type Dimension =
  | 'usability'
  | 'consistency'
  | 'accessibility'
  | 'clarity'
  | 'coherence'
  | 'performance'
  | 'compliance';

export type MeasurementType = 'percentage' | 'score_5' | 'score_7' | 'score_100' | 'count';

export type Status = 'on-track' | 'at-risk' | 'off-track';

export type Trend = 'up' | 'down' | 'stable';

export type Polarity = 'higher-is-better' | 'lower-is-better';

export interface MetricDefinition {
  id: string;
  name: string;
  quadrant: Quadrant;
  dimensions: Dimension[];
  measurementType: MeasurementType;
  target: number;
  description: string;
  howToMeasure: string;
  polarity: Polarity;
}

export interface MetricValue {
  metricId: string;
  period: string; // YYYY-MM
  value: number;
}

export interface SquadValue {
  metricId: string;
  period: string;
  squad: string;
  value: number;
}

export interface DimensionMetadata {
  id: Dimension;
  name: string;
  description: string;
  whyItMatters: string;
}
