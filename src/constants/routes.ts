export const ROUTES = {
  EXECUTIVE_SUMMARY: '/',
  QUADRANT_DETAIL: '/quadrant/:quadrantId',
  METRIC_DETAIL: '/metric/:metricId',
  DIMENSION_VIEW: '/dimension/:dimensionId',
  DATA_UPLOAD: '/upload',
} as const;

export function quadrantPath(quadrantId: string): string {
  return `/quadrant/${quadrantId}`;
}

export function metricPath(metricId: string): string {
  return `/metric/${metricId}`;
}

export function dimensionPath(dimensionId: string): string {
  return `/dimension/${dimensionId}`;
}
