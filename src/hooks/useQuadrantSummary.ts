import { useMemo } from 'react';
import { useSummaryService } from '@/data/serviceHooks';

export function useQuadrantSummary(period: string) {
  const summaryService = useSummaryService();

  return useMemo(() => {
    if (!summaryService) return [];
    return summaryService.getQuadrantSummary(period);
  }, [summaryService, period]);
}

export function useAlerts(period: string) {
  const summaryService = useSummaryService();

  return useMemo(() => {
    if (!summaryService) return [];
    return summaryService.getAlerts(period);
  }, [summaryService, period]);
}
