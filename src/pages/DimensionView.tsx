import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePeriodFilter } from '@/hooks/usePeriodFilter';
import { useMetrics } from '@/hooks/useMetrics';
import { useAllMetricsWithStatus } from '@/hooks/useMetricValues';
import { useDimensionService, useMetricService } from '@/data/serviceHooks';
import { DIMENSION_META } from '@/constants/dimensions';
import { metricPath } from '@/constants/routes';
import { formatMetricValue, formatTarget } from '@/utils/formatters';
import { formatPeriodLabel } from '@/utils/periodUtils';
import { normalise } from '@/utils/normaliser';
import type { Dimension } from '@/types/domain';
import StatusBadge from '@/components/shared/StatusBadge';
import TrendArrow from '@/components/shared/TrendArrow';
import QuadrantBadge from '@/components/shared/QuadrantBadge';
import EmptyState from '@/components/shared/EmptyState';
import TimeSeriesChart from '@/components/charts/TimeSeriesChart';
import type { TimeSeriesDataPoint } from '@/components/charts/TimeSeriesChart';

export default function DimensionView() {
  const { dimensionId } = useParams<{ dimensionId: string }>();
  const navigate = useNavigate();
  const { selectedPeriod } = usePeriodFilter();
  const dimension = dimensionId as Dimension;
  const dimMeta = DIMENSION_META[dimension];
  const dimensionService = useDimensionService();
  const metricService = useMetricService();
  const definitions = useMetrics({ dimension });
  const allStatuses = useAllMetricsWithStatus(selectedPeriod);

  if (!dimMeta) return <EmptyState title="Dimension not found" />;

  const metadata = dimensionService?.getDimension(dimension);

  const metricStatuses = useMemo(() => {
    return definitions.map(def => {
      const status = allStatuses.find(s => s.metricId === def.id);
      return { def, status };
    });
  }, [definitions, allStatuses]);

  // Composite trend line: average normalised scores across all metrics in this dimension
  const compositeTrend: TimeSeriesDataPoint[] = useMemo(() => {
    if (!metricService) return [];

    const periods = metricService.getAllValues()
      .map(v => v.period)
      .filter((p, i, arr) => arr.indexOf(p) === i)
      .sort();

    return periods.map(period => {
      const scores = definitions.map(def => {
        const val = metricService.getValueForPeriod(def.id, period);
        if (!val) return null;
        return normalise(val.value, def.target, def.measurementType, def.polarity);
      }).filter((s): s is number => s !== null);

      const avg = scores.length > 0
        ? scores.reduce((a, b) => a + b, 0) / scores.length
        : 0;

      return {
        period,
        value: Math.round(avg * 10) / 10,
        label: formatPeriodLabel(period),
      };
    });
  }, [definitions, metricService]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface-card rounded-lg border border-border p-5" style={{ borderLeftWidth: 4, borderLeftColor: dimMeta.color }}>
        <h2 className="text-xl font-bold text-text-primary">{metadata?.name ?? dimMeta.label}</h2>
        {metadata && (
          <>
            <p className="text-sm text-text-secondary mt-2">{metadata.description}</p>
            <p className="text-sm text-text-muted mt-2">
              <span className="font-medium">Why it matters:</span> {metadata.whyItMatters}
            </p>
          </>
        )}
      </div>

      {/* Metrics tagged with this dimension */}
      <div className="bg-surface-card rounded-lg border border-border overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <h3 className="text-sm font-semibold text-text-primary">
            Metrics ({definitions.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-gray-50/50">
                <th className="text-left px-4 py-3 font-medium text-text-muted">ID</th>
                <th className="text-left px-4 py-3 font-medium text-text-muted">Metric</th>
                <th className="text-left px-4 py-3 font-medium text-text-muted">Quadrant</th>
                <th className="text-right px-4 py-3 font-medium text-text-muted">Value</th>
                <th className="text-right px-4 py-3 font-medium text-text-muted">Target</th>
                <th className="text-center px-4 py-3 font-medium text-text-muted">Trend</th>
                <th className="text-center px-4 py-3 font-medium text-text-muted">Status</th>
              </tr>
            </thead>
            <tbody>
              {metricStatuses.map(({ def, status }) => (
                <tr
                  key={def.id}
                  className="border-b border-border-light hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(metricPath(def.id))}
                >
                  <td className="px-4 py-3 text-text-muted">{def.id}</td>
                  <td className="px-4 py-3 text-text-primary font-medium">{def.name}</td>
                  <td className="px-4 py-3">
                    <QuadrantBadge quadrant={def.quadrant} />
                  </td>
                  <td className="px-4 py-3 text-right font-medium">
                    {status ? formatMetricValue(status.value, def.measurementType) : '—'}
                  </td>
                  <td className="px-4 py-3 text-right text-text-muted">
                    {formatTarget(def.target, def.measurementType)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {status && <TrendArrow trend={status.trend} />}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {status && <StatusBadge status={status.status} />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Composite Trend */}
      <div className="bg-surface-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4">
          Composite Dimension Score (Normalised Average)
        </h3>
        <TimeSeriesChart
          data={compositeTrend}
          color={dimMeta.color}
          yAxisLabel="Score (0-100)"
        />
      </div>
    </div>
  );
}
