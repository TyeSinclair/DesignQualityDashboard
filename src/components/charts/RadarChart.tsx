import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';

export interface RadarDataPoint {
  label: string;
  current: number;
  previous: number | null;
  fullMark?: number;
}

interface RadarChartProps {
  data: RadarDataPoint[];
  onLabelClick?: (label: string) => void;
}

export default function RadarChart({ data, onLabelClick }: RadarChartProps) {
  const hasPrevious = data.some(d => d.previous !== null);

  return (
    <ResponsiveContainer width="100%" height={320}>
      <RechartsRadarChart data={data} aria-label="Dimension radar chart">
        <PolarGrid stroke="#E5E7EB" />
        <PolarAngleAxis
          dataKey="label"
          tick={({ x, y, payload }) => (
            <text
              x={x}
              y={y}
              textAnchor="middle"
              fill="#374151"
              fontSize={12}
              className={onLabelClick ? 'cursor-pointer hover:fill-blue-600' : ''}
              onClick={() => onLabelClick?.(payload.value as string)}
            >
              {payload.value}
            </text>
          )}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 100]}
          tick={{ fontSize: 10, fill: '#9CA3AF' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #E5E7EB',
            borderRadius: '6px',
            fontSize: '13px',
          }}
          formatter={(value) => `${Math.round(Number(value))}`}
        />
        <Radar
          name="Current"
          dataKey="current"
          stroke="#0050A0"
          fill="#0050A0"
          fillOpacity={0.15}
          strokeWidth={2}
        />
        {hasPrevious && (
          <Radar
            name="Previous"
            dataKey="previous"
            stroke="#9CA3AF"
            fill="#9CA3AF"
            fillOpacity={0.05}
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
        )}
        <Legend
          wrapperStyle={{ fontSize: '12px' }}
        />
      </RechartsRadarChart>
    </ResponsiveContainer>
  );
}
