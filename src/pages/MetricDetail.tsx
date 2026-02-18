import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { usePeriodFilter } from '@/hooks/usePeriodFilter';
import { useMetricValues, useMetricWithStatus } from '@/hooks/useMetricValues';
import { useSquadValues } from '@/hooks/useSquadValues';
import { useMetricService } from '@/data/serviceHooks';
import { formatMetricValue, formatTarget } from '@/utils/formatters';
import { formatPeriodLabel } from '@/utils/periodUtils';
import { computeStatus } from '@/data/statusComputer';
import StatusBadge from '@/components/shared/StatusBadge';
import TrendArrow from '@/components/shared/TrendArrow';
import QuadrantBadge from '@/components/shared/QuadrantBadge';
import DimensionTag from '@/components/shared/DimensionTag';
import EmptyState from '@/components/shared/EmptyState';
import TimeSeriesChart from '@/components/charts/TimeSeriesChart';
import type { TimeSeriesDataPoint } from '@/components/charts/TimeSeriesChart';
import GroupedBarChart from '@/components/charts/GroupedBarChart';
import type { GroupedBarDataPoint } from '@/components/charts/GroupedBarChart';

export default function MetricDetail() {
  const { metricId } = useParams<{ metricId: string }>();
  const { selectedPeriod } = usePeriodFilter();
  const metricService = useMetricService();
  const { timeSeries, definition } = useMetricValues(metricId ?? '');
  const currentStatus = useMetricWithStatus(metricId ?? '', selectedPeriod);
  const { hasData: hasSquadData, values: squadValues, squads } = useSquadValues(metricId ?? '', selectedPeriod);

  if (!definition || !metricId) {
    return <EmptyState title="Metric not found" />;
  }

  const chartData: TimeSeriesDataPoint[] = useMemo(() => {
    return timeSeries.map(v => ({
      period: v.period,
      value: v.value,
      label: formatPeriodLabel(v.period),
    }));
  }, [timeSeries]);

  const squadChartData = useMemo((): { data: GroupedBarDataPoint[]; squads: string[] } | null => {
    if (!hasSquadData || squadValues.length === 0) return null;

    const point: GroupedBarDataPoint = { name: formatPeriodLabel(selectedPeriod) };
    for (const sv of squadValues) {
      point[sv.squad] = sv.value;
    }
    return { data: [point], squads };
  }, [hasSquadData, squadValues, squads, selectedPeriod]);

  // Status history timeline
  const statusHistory = useMemo(() => {
    if (!metricService) return [];
    return timeSeries.map(v => ({
      period: v.period,
      label: formatPeriodLabel(v.period),
      status: computeStatus(v.value, definition.target, definition.polarity),
      value: v.value,
    }));
  }, [timeSeries, definition, metricService]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface-card rounded-lg border border-border p-5">
        <div className="flex flex-wrap items-start gap-3 mb-3">
          <span className="text-lg font-bold text-text-primary">{definition.id}</span>
          <QuadrantBadge quadrant={definition.quadrant} />
          {definition.dimensions.map(d => (
            <DimensionTag key={d} dimension={d} />
          ))}
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">{definition.name}</h2>
        <p className="text-sm text-text-secondary mb-3">{definition.description}</p>
        <p className="text-xs text-text-muted">
          <span className="font-medium">How to measure:</span> {definition.howToMeasure}
        </p>

        {currentStatus && (
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border-light">
            <div>
              <span className="text-2xl font-bold text-text-primary">
                {formatMetricValue(currentStatus.value, definition.measurementType)}
              </span>
              <span className="text-sm text-text-muted ml-2">
                Target: {formatTarget(definition.target, definition.measurementType)}
              </span>
            </div>
            <StatusBadge status={currentStatus.status} />
            <TrendArrow trend={currentStatus.trend} />
          </div>
        )}
      </div>

      {/* Time Series */}
      <div className="bg-surface-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4">12-Month Trend</h3>
        <TimeSeriesChart
          data={chartData}
          target={definition.target}
          color="#0050A0"
        />
      </div>

      {/* Squad Breakdown */}
      {squadChartData && (
        <div className="bg-surface-card rounded-lg border border-border p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Squad Breakdown</h3>
          <GroupedBarChart data={squadChartData.data} squads={squadChartData.squads} />
        </div>
      )}

      {/* Status History Timeline */}
      <div className="bg-surface-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Status History</h3>
        <div className="flex gap-1 overflow-x-auto pb-2">
          {statusHistory.map(entry => (
            <div key={entry.period} className="flex flex-col items-center min-w-[60px]">
              <StatusBadge status={entry.status} />
              <span className="text-xs text-text-muted mt-1">
                {formatMetricValue(entry.value, definition.measurementType)}
              </span>
              <span className="text-xs text-text-muted">{entry.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
