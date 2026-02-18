import Sparkline from '@/components/shared/Sparkline';

export interface SparklineItem {
  id: string;
  name: string;
  value: string; // pre-formatted
  data: number[];
  color: string;
  onClick?: () => void;
}

interface SparklineGridProps {
  title: string;
  items: SparklineItem[];
  accentColor: string;
}

export default function SparklineGrid({ title, items, accentColor }: SparklineGridProps) {
  return (
    <div>
      <h3
        className="text-sm font-semibold mb-3 flex items-center gap-2"
        style={{ color: accentColor }}
      >
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
        {title}
      </h3>
      <div className="space-y-1">
        {items.map(item => (
          <div
            key={item.id}
            className={`flex items-center gap-3 px-3 py-2 rounded-md ${
              item.onClick ? 'cursor-pointer hover:bg-gray-50' : ''
            }`}
            onClick={item.onClick}
            role={item.onClick ? 'button' : undefined}
            tabIndex={item.onClick ? 0 : undefined}
            onKeyDown={item.onClick ? (e) => { if (e.key === 'Enter') item.onClick?.(); } : undefined}
          >
            <span className="text-xs text-text-muted w-10 shrink-0">{item.id}</span>
            <span className="text-sm text-text-primary truncate flex-1 min-w-0">{item.name}</span>
            <span className="text-sm font-medium text-text-primary w-14 text-right shrink-0">{item.value}</span>
            <Sparkline data={item.data} color={item.color} />
          </div>
        ))}
      </div>
    </div>
  );
}
