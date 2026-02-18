import { formatPeriodLabel } from '@/utils/periodUtils';

interface PeriodSelectorProps {
  periods: string[];
  selected: string;
  onChange: (period: string) => void;
}

export default function PeriodSelector({ periods, selected, onChange }: PeriodSelectorProps) {
  return (
    <select
      value={selected}
      onChange={e => onChange(e.target.value)}
      className="px-3 py-1.5 text-sm border border-border rounded-md bg-surface-card text-text-primary focus:outline-none focus:ring-2 focus:ring-tui-blue/30 focus:border-tui-blue"
      aria-label="Select period"
    >
      {[...periods].reverse().map(p => (
        <option key={p} value={p}>
          {formatPeriodLabel(p)}
        </option>
      ))}
    </select>
  );
}
