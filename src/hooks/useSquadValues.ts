import { useMemo } from 'react';
import { useSquadService } from '@/data/serviceHooks';

export function useSquadValues(metricId: string, period: string) {
  const squadService = useSquadService();

  return useMemo(() => {
    if (!squadService) return { hasData: false, values: [], squads: [] };
    return {
      hasData: squadService.hasSquadData(metricId),
      values: squadService.getSquadBreakdown(metricId, period),
      squads: squadService.getSquadList(),
    };
  }, [squadService, metricId, period]);
}
