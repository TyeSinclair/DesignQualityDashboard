import type { Status, Trend } from '@/types/domain';
import StatusBadge from './StatusBadge';
import TrendArrow from './TrendArrow';
import Sparkline from './Sparkline';

interface MetricCardProps {
  metricId: string;
  name: string;
  value: string; // pre-formatted
  target: string; // pre-formatted
  status: Status;
  trend: Trend;
  sparklineData: number[];
  sparklineColor?: string;
  onClick?: () => void;
}

export default function MetricCard({
  metricId,
  name,
  value,
  target,
  status,
  trend,
  sparklineData,
  sparklineColor,
  onClick,
}: MetricCardProps) {
  return (
    <div
      className={`bg-surface-card rounded-lg border border-border p-4 ${
        onClick ? 'cursor-pointer hover:shadow-md hover:border-tui-blue/30 transition-all' : ''
      }`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <span className="text-xs text-text-muted">{metricId}</span>
          <h3 className="text-sm font-medium text-text-primary truncate">{name}</h3>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-semibold text-text-primary">{value}</span>
            <TrendArrow trend={trend} />
          </div>
          <span className="text-xs text-text-muted">Target: {target}</span>
        </div>
        <Sparkline data={sparklineData} color={sparklineColor} />
      </div>
    </div>
  );
}
