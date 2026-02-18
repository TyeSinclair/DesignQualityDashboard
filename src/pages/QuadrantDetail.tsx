import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePeriodFilter } from '@/hooks/usePeriodFilter';
import { useMetrics } from '@/hooks/useMetrics';
import { useAllMetricsWithStatus } from '@/hooks/useMetricValues';
import { useMetricService, useSquadService } from '@/data/serviceHooks';
import { QUADRANT_META } from '@/constants/quadrants';
import { metricPath } from '@/constants/routes';
import { formatMetricValue, formatTarget } from '@/utils/formatters';
import type { Quadrant } from '@/types/domain';
import StatusBadge from '@/components/shared/StatusBadge';
import TrendArrow from '@/components/shared/TrendArrow';
import Sparkline from '@/components/shared/Sparkline';
import HorizontalBarChart from '@/components/charts/HorizontalBarChart';
import type { HBarItem } from '@/components/charts/HorizontalBarChart';
import GroupedBarChart from '@/components/charts/GroupedBarChart';
import type { GroupedBarDataPoint } from '@/components/charts/GroupedBarChart';
import EmptyState from '@/components/shared/EmptyState';

export default function QuadrantDetail() {
  const { quadrantId } = useParams<{ quadrantId: string }>();
  const navigate = useNavigate();
  const { selectedPeriod } = usePeriodFilter();
  const quadrant = quadrantId as Quadrant;
  const meta = QUADRANT_META[quadrant];
  const definitions = useMetrics({ quadrant });
  const allStatuses = useAllMetricsWithStatus(selectedPeriod);
  const metricService = useMetricService();
  const squadService = useSquadService();

  if (!meta) return <EmptyState title="Quadrant not found" />;

  const metricStatuses = useMemo(() => {
    return definitions.map(def => {
      const status = allStatuses.find(s => s.metricId === def.id);
      return { def, status };
    });
  }, [definitions, allStatuses]);

  const barData: HBarItem[] = useMemo(() => {
    return metricStatuses.map(({ def, status }) => ({
      name: def.id,
      value: status?.value ?? 0,
      target: def.target,
      color: meta.color,
    }));
  }, [metricStatuses, meta.color]);

  // Squad comparison: check if any metric in this quadrant has squad data
  const squadData = useMemo(() => {
    if (!squadService || !metricService) return null;

    const metricsWithSquads = definitions.filter(d => squadService.hasSquadData(d.id));
    if (metricsWithSquads.length === 0) return null;

    const squads = squadService.getSquadList();
    const data: GroupedBarDataPoint[] = metricsWithSquads.map(def => {
      const breakdown = squadService.getSquadBreakdown(def.id, selectedPeriod);
      const point: GroupedBarDataPoint = { name: def.id };
      for (const squad of squads) {
        const sv = breakdown.find(b => b.squad === squad);
        point[squad] = sv?.value ?? 0;
      }
      return point;
    });

    return { data, squads };
  }, [definitions, squadService, metricService, selectedPeriod]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary">{meta.label}</h2>
        <p className="text-sm text-text-muted mt-1">{meta.description}</p>
      </div>

      {/* Metric Table */}
      <div className="bg-surface-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-gray-50/50">
                <th className="text-left px-4 py-3 font-medium text-text-muted">ID</th>
                <th className="text-left px-4 py-3 font-medium text-text-muted">Metric</th>
                <th className="text-right px-4 py-3 font-medium text-text-muted">Value</th>
                <th className="text-right px-4 py-3 font-medium text-text-muted">Target</th>
                <th className="text-center px-4 py-3 font-medium text-text-muted">Trend</th>
                <th className="text-center px-4 py-3 font-medium text-text-muted">Status</th>
                <th className="text-right px-4 py-3 font-medium text-text-muted">6-Period</th>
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
                  <td className="px-4 py-3 text-right">
                    {metricService && (
                      <Sparkline
                        data={metricService.getSparklineData(def.id, 6)}
                        color={meta.color}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Horizontal Bar Chart */}
      <div className="bg-surface-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4">
          Current Values vs Target
          <span className="ml-2 text-xs font-normal text-red-500">(dashed = target)</span>
        </h3>
        <HorizontalBarChart data={barData} color={meta.color} />
      </div>

      {/* Squad Comparison */}
      {squadData && (
        <div className="bg-surface-card rounded-lg border border-border p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Squad Comparison</h3>
          <GroupedBarChart data={squadData.data} squads={squadData.squads} />
        </div>
      )}
    </div>
  );
}
