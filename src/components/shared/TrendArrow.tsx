import type { Trend } from '@/types/domain';

interface TrendArrowProps {
  trend: Trend;
}

const ARROWS: Record<Trend, { symbol: string; color: string; label: string }> = {
  up: { symbol: '↑', color: '#16A34A', label: 'Improving' },
  down: { symbol: '↓', color: '#DC2626', label: 'Declining' },
  stable: { symbol: '→', color: '#6B7280', label: 'Stable' },
};

export default function TrendArrow({ trend }: TrendArrowProps) {
  const { symbol, color, label } = ARROWS[trend];
  return (
    <span
      className="inline-flex items-center text-sm font-medium"
      style={{ color }}
      aria-label={label}
      title={label}
    >
      {symbol}
    </span>
  );
}
