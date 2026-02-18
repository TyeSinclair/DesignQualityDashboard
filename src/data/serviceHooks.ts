import { useContext } from 'react';
import { DataContext } from './DataContext';
import type { MetricService } from './services/MetricService';
import type { SquadService } from './services/SquadService';
import type { DimensionService } from './services/DimensionService';
import type { SummaryService } from './services/SummaryService';
import type { PeriodService } from './services/PeriodService';

export function useDataContext() {
  return useContext(DataContext);
}

export function useMetricService(): MetricService | null {
  const { services } = useContext(DataContext);
  return services?.metricService ?? null;
}

export function useSquadService(): SquadService | null {
  const { services } = useContext(DataContext);
  return services?.squadService ?? null;
}

export function useDimensionService(): DimensionService | null {
  const { services } = useContext(DataContext);
  return services?.dimensionService ?? null;
}

export function useSummaryService(): SummaryService | null {
  const { services } = useContext(DataContext);
  return services?.summaryService ?? null;
}

export function usePeriodService(): PeriodService | null {
  const { services } = useContext(DataContext);
  return services?.periodService ?? null;
}
