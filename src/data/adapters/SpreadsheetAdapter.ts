import * as XLSX from 'xlsx';
import type { DataAdapter } from '@/types/adapter';
import type {
  MetricDefinition,
  MetricValue,
  SquadValue,
  DimensionMetadata,
  Quadrant,
  Dimension,
  MeasurementType,
  Polarity,
} from '@/types/domain';

const ALL_DIMENSIONS: Dimension[] = [
  'usability', 'consistency', 'accessibility', 'clarity',
  'coherence', 'performance', 'compliance',
];

// Metrics where lower values are better
const LOWER_IS_BETTER_IDS = new Set([
  'LA01', 'LA02', 'LA04', 'LA05',
  'LG03', 'LG05', 'LG06',
]);

interface RawDefinition {
  metric_id: string;
  name: string;
  quadrant: string;
  dimensions: string;
  measurement_type: string;
  target: number;
  description: string;
  how_to_measure: string;
}

interface RawMetricValue {
  metric_id: string;
  period: string;
  value: number;
  status: string;
}

interface RawSquadValue {
  metric_id: string;
  period: string;
  squad: string;
  value: number;
}

interface RawDimensionMeta {
  dimension_id: string;
  name: string;
  description: string;
  why_it_matters: string;
}

function parseDimensions(raw: string): Dimension[] {
  if (raw.trim().toLowerCase() === 'all') return ALL_DIMENSIONS;
  return raw.split(',').map(d => d.trim().toLowerCase() as Dimension);
}

function mapMeasurementType(raw: string, metricId: string): MeasurementType {
  if (raw === 'percentage') return 'percentage';
  if (raw === 'count') return 'count';
  if (raw === 'score') {
    // Determine score scale from metric ID
    if (metricId === 'LG01') return 'score_7'; // Customer Effort Score /7
    if (metricId === 'LO03') return 'score_100'; // Content Readability Score (Flesch-like)
    return 'score_5'; // LO04, LO06, LG04 are /5
  }
  return 'percentage';
}

export class SpreadsheetAdapter implements DataAdapter {
  private workbook: XLSX.WorkBook;

  constructor(data: ArrayBuffer) {
    this.workbook = XLSX.read(data, { type: 'array' });
  }

  static async fromFile(file: File): Promise<SpreadsheetAdapter> {
    const buffer = await file.arrayBuffer();
    return new SpreadsheetAdapter(buffer);
  }

  static async fromUrl(url: string): Promise<SpreadsheetAdapter> {
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    return new SpreadsheetAdapter(buffer);
  }

  async loadMetricDefinitions(): Promise<MetricDefinition[]> {
    const sheet = this.workbook.Sheets['metric_definitions'];
    if (!sheet) throw new Error('Sheet "metric_definitions" not found');

    const rows = XLSX.utils.sheet_to_json<RawDefinition>(sheet);
    return rows.map(row => ({
      id: row.metric_id,
      name: row.name,
      quadrant: row.quadrant as Quadrant,
      dimensions: parseDimensions(row.dimensions),
      measurementType: mapMeasurementType(row.measurement_type, row.metric_id),
      target: row.target,
      description: row.description,
      howToMeasure: row.how_to_measure,
      polarity: LOWER_IS_BETTER_IDS.has(row.metric_id)
        ? 'lower-is-better' as Polarity
        : 'higher-is-better' as Polarity,
    }));
  }

  async loadMetricValues(): Promise<MetricValue[]> {
    const sheet = this.workbook.Sheets['metric_values'];
    if (!sheet) throw new Error('Sheet "metric_values" not found');

    const rows = XLSX.utils.sheet_to_json<RawMetricValue>(sheet);
    return rows.map(row => ({
      metricId: row.metric_id,
      period: row.period,
      value: row.value,
    }));
  }

  async loadSquadValues(): Promise<SquadValue[]> {
    const sheet = this.workbook.Sheets['squad_values'];
    if (!sheet) throw new Error('Sheet "squad_values" not found');

    const rows = XLSX.utils.sheet_to_json<RawSquadValue>(sheet);
    return rows.map(row => ({
      metricId: row.metric_id,
      period: row.period,
      squad: row.squad,
      value: row.value,
    }));
  }

  async loadDimensionMetadata(): Promise<DimensionMetadata[]> {
    const sheet = this.workbook.Sheets['dimension_metadata'];
    if (!sheet) throw new Error('Sheet "dimension_metadata" not found');

    const rows = XLSX.utils.sheet_to_json<RawDimensionMeta>(sheet);
    return rows.map(row => ({
      id: row.dimension_id as Dimension,
      name: row.name,
      description: row.description,
      whyItMatters: row.why_it_matters,
    }));
  }

  async loadSquadList(): Promise<string[]> {
    const sheet = this.workbook.Sheets['squad_values'];
    if (!sheet) return [];

    const rows = XLSX.utils.sheet_to_json<RawSquadValue>(sheet);
    return [...new Set(rows.map(r => r.squad))].sort();
  }
}
