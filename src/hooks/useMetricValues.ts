import { useMemo } from 'react';
import { useMetricService } from '@/data/serviceHooks';

export function useMetricValues(metricId: string) {
  const metricService = useMetricService();

  return useMemo(() => {
    if (!metricService) return { timeSeries: [], sparkline: [], current: null };
    return {
      timeSeries: metricService.getTimeSeries(metricId),
      sparkline: metricService.getSparklineData(metricId),
      definition: metricService.getDefinition(metricId),
    };
  }, [metricService, metricId]);
}

export function useMetricWithStatus(metricId: string, period: string) {
  const metricService = useMetricService();

  return useMemo(() => {
    if (!metricService) return null;
    return metricService.getMetricWithStatus(metricId, period);
  }, [metricService, metricId, period]);
}

export function useAllMetricsWithStatus(period: string) {
  const metricService = useMetricService();

  return useMemo(() => {
    if (!metricService) return [];
    return metricService.getAllMetricsWithStatus(period);
  }, [metricService, period]);
}
