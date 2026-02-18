import { useMemo } from 'react';
import { useMetricService } from '@/data/serviceHooks';
import type { Quadrant, Dimension } from '@/types/domain';

export function useMetrics(filter?: { quadrant?: Quadrant; dimension?: Dimension }) {
  const metricService = useMetricService();

  return useMemo(() => {
    if (!metricService) return [];
    if (filter?.quadrant) return metricService.getByQuadrant(filter.quadrant);
    if (filter?.dimension) return metricService.getByDimension(filter.dimension);
    return metricService.getDefinitions();
  }, [metricService, filter?.quadrant, filter?.dimension]);
}
