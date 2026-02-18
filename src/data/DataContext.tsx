import { createContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { DataAdapter } from '@/types/adapter';
import { MetricService } from '@/data/services/MetricService';
import { SquadService } from '@/data/services/SquadService';
import { DimensionService } from '@/data/services/DimensionService';
import { SummaryService } from '@/data/services/SummaryService';
import { PeriodService } from '@/data/services/PeriodService';
import { SpreadsheetAdapter } from '@/data/adapters/SpreadsheetAdapter';

export interface DataServices {
  metricService: MetricService;
  squadService: SquadService;
  dimensionService: DimensionService;
  summaryService: SummaryService;
  periodService: PeriodService;
}

export interface DataContextValue {
  services: DataServices | null;
  loading: boolean;
  error: string | null;
  loadFromAdapter: (adapter: DataAdapter) => Promise<void>;
  loadFromFile: (file: File) => Promise<void>;
}

export const DataContext = createContext<DataContextValue>({
  services: null,
  loading: true,
  error: null,
  loadFromAdapter: async () => {},
  loadFromFile: async () => {},
});

async function buildServices(adapter: DataAdapter): Promise<DataServices> {
  const [definitions, values, squadValues, dimensionMeta, squads] = await Promise.all([
    adapter.loadMetricDefinitions(),
    adapter.loadMetricValues(),
    adapter.loadSquadValues(),
    adapter.loadDimensionMetadata(),
    adapter.loadSquadList(),
  ]);

  return {
    metricService: new MetricService(definitions, values),
    squadService: new SquadService(squadValues, squads),
    dimensionService: new DimensionService(dimensionMeta, definitions, values),
    summaryService: new SummaryService(definitions, values),
    periodService: new PeriodService(values),
  };
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<DataServices | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadFromAdapter = useCallback(async (adapter: DataAdapter) => {
    setLoading(true);
    setError(null);
    try {
      const svc = await buildServices(adapter);
      setServices(svc);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadFromFile = useCallback(async (file: File) => {
    try {
      const adapter = await SpreadsheetAdapter.fromFile(file);
      await loadFromAdapter(adapter);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to parse spreadsheet');
      setLoading(false);
    }
  }, [loadFromAdapter]);

  // Auto-load default data on mount
  useEffect(() => {
    async function loadDefault() {
      try {
        const adapter = await SpreadsheetAdapter.fromUrl('/design_quality_data.xlsx');
        await loadFromAdapter(adapter);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load default data');
        setLoading(false);
      }
    }
    loadDefault();
  }, [loadFromAdapter]);

  return (
    <DataContext.Provider value={{ services, loading, error, loadFromAdapter, loadFromFile }}>
      {children}
    </DataContext.Provider>
  );
}
