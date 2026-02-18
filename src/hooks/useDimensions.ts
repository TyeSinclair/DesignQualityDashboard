import { useMemo } from 'react';
import { useDimensionService } from '@/data/serviceHooks';

export function useDimensions() {
  const dimensionService = useDimensionService();

  return useMemo(() => {
    if (!dimensionService) return [];
    return dimensionService.getDimensions();
  }, [dimensionService]);
}

export function useDimensionScores(period: string) {
  const dimensionService = useDimensionService();

  return useMemo(() => {
    if (!dimensionService) return [];
    return dimensionService.getDimensionScores(period);
  }, [dimensionService, period]);
}
