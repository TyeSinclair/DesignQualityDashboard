import { useSearchParams } from 'react-router-dom';
import { usePeriodService } from '@/data/serviceHooks';

export function usePeriodFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const periodService = usePeriodService();

  const periods = periodService?.getAvailablePeriods() ?? [];
  const latestPeriod = periodService?.getLatestPeriod() ?? '';
  const selectedPeriod = searchParams.get('period') ?? latestPeriod;

  function setPeriod(period: string) {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set('period', period);
      return next;
    });
  }

  return { selectedPeriod, periods, setPeriod };
}
