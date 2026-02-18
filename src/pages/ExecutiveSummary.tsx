import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePeriodFilter } from '@/hooks/usePeriodFilter';
import { useQuadrantSummary, useAlerts } from '@/hooks/useQuadrantSummary';
import { useDimensionScores } from '@/hooks/useDimensions';
import { useMetricService } from '@/data/serviceHooks';
import { QUADRANT_META, QUADRANT_ORDER } from '@/constants/quadrants';
import { DIMENSION_META, DIMENSION_ORDER } from '@/constants/dimensions';
import { quadrantPath, metricPath, dimensionPath } from '@/constants/routes';
import { formatMetricValue } from '@/utils/formatters';
import type { Quadrant } from '@/types/domain';
import type { QuadrantSummary as QSType } from '@/types/computed';
import RadarChart from '@/components/charts/RadarChart';
import type { RadarDataPoint } from '@/components/charts/RadarChart';
import SparklineGrid from '@/components/charts/SparklineGrid';
import type { SparklineItem } from '@/components/charts/SparklineGrid';
import StatusBadge from '@/components/shared/StatusBadge';
import TrendArrow from '@/components/shared/TrendArrow';

function QuadrantCard({
  summary,
  onClick,
}: {
  summary: QSType;
  onClick: () => void;
}) {
  const meta = QUADRANT_META[summary.quadrant];
  const total = summary.totalMetrics;
  const pct = total > 0 ? Math.round((summary.onTrack / total) * 100) : 0;

  return (
    <div
      className="bg-surface-card rounded-lg border border-border p-5 cursor-pointer hover:shadow-md hover:border-opacity-60 transition-all"
      style={{ borderLeftWidth: 4, borderLeftColor: meta.color }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter') onClick(); }}
    >
      <h3 className="text-sm font-semibold text-text-primary mb-1">{meta.shortLabel}</h3>
      <p className="text-xs text-text-muted mb-3">{meta.description}</p>
      <div className="flex items-end justify-between">
        <div>
          <span className="text-2xl font-bold" style={{ color: meta.color }}>{summary.onTrack}</span>
          <span className="text-sm text-text-muted"> / {total} on track</span>
        </div>
        <div className="text-right">
          <div
            className="text-lg font-semibold"
            style={{ color: pct >= 80 ? '#16A34A' : pct >= 50 ? '#EAB308' : '#DC2626' }}
          >
            {pct}%
          </div>
        </div>
      </div>
      {(summary.atRisk > 0 || summary.offTrack > 0) && (
        <div className="flex gap-3 mt-2 text-xs">
          {summary.atRisk > 0 && (
            <span className="text-amber-600">{summary.atRisk} at risk</span>
          )}
          {summary.offTrack > 0 && (
            <span className="text-red-600">{summary.offTrack} off track</span>
          )}
        </div>
      )}
    </div>
  );
}

export default function ExecutiveSummary() {
  const navigate = useNavigate();
  const { selectedPeriod } = usePeriodFilter();
  const summaries = useQuadrantSummary(selectedPeriod);
  const alerts = useAlerts(selectedPeriod);
  const dimensionScores = useDimensionScores(selectedPeriod);
  const metricService = useMetricService();

  const radarData: RadarDataPoint[] = useMemo(() => {
    return DIMENSION_ORDER.map(dimId => {
      const score = dimensionScores.find(s => s.dimension === dimId);
      return {
        label: DIMENSION_META[dimId].label,
        current: score?.score ?? 0,
        previous: score?.previousScore ?? null,
        fullMark: 100,
      };
    });
  }, [dimensionScores]);

  const sparklinesByQuadrant = useMemo(() => {
    if (!metricService) return {
      'leading-process': [],
      'leading-outcome': [],
      'lagging-process': [],
      'lagging-outcome': [],
    } as Record<Quadrant, SparklineItem[]>;
    const result: Record<Quadrant, SparklineItem[]> = {
      'leading-process': [],
      'leading-outcome': [],
      'lagging-process': [],
      'lagging-outcome': [],
    };

    for (const q of QUADRANT_ORDER) {
      const defs = metricService.getByQuadrant(q);
      const color = QUADRANT_META[q].color;

      result[q] = defs.map(def => {
        const val = metricService.getValueForPeriod(def.id, selectedPeriod);
        return {
          id: def.id,
          name: def.name,
          value: val ? formatMetricValue(val.value, def.measurementType) : '—',
          data: metricService.getSparklineData(def.id, 6),
          color,
          onClick: () => navigate(metricPath(def.id)),
        };
      });
    }
    return result;
  }, [metricService, selectedPeriod, navigate]);

  const handleDimensionClick = (label: string) => {
    const dim = DIMENSION_ORDER.find(d => DIMENSION_META[d].label === label);
    if (dim) navigate(dimensionPath(dim));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-text-primary">Executive Summary</h2>

      {/* Quadrant Health Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {summaries.map(s => (
          <QuadrantCard
            key={s.quadrant}
            summary={s}
            onClick={() => navigate(quadrantPath(s.quadrant))}
          />
        ))}
      </div>

      {/* Radar + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-card rounded-lg border border-border p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Quality Dimensions</h3>
          <RadarChart data={radarData} onLabelClick={handleDimensionClick} />
        </div>

        <div className="bg-surface-card rounded-lg border border-border p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4">
            Alerts
            {alerts.length > 0 && (
              <span className="ml-2 text-xs font-normal text-text-muted">({alerts.length})</span>
            )}
          </h3>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {alerts.length === 0 ? (
              <p className="text-sm text-text-muted py-4 text-center">All metrics on track</p>
            ) : (
              alerts.map(alert => (
                <div
                  key={alert.metricId}
                  className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(metricPath(alert.metricId))}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => { if (e.key === 'Enter') navigate(metricPath(alert.metricId)); }}
                >
                  <StatusBadge status={alert.status} />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm text-text-primary truncate block">{alert.metricName}</span>
                  </div>
                  <TrendArrow trend={alert.trend} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Sparkline Grid by Quadrant */}
      <div className="bg-surface-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4">All Metrics — 6-Period Trend</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {QUADRANT_ORDER.map(q => (
            <SparklineGrid
              key={q}
              title={QUADRANT_META[q].shortLabel}
              items={sparklinesByQuadrant[q] ?? []}
              accentColor={QUADRANT_META[q].color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
