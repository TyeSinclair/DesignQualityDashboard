import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export interface TimeSeriesDataPoint {
  period: string;
  value: number;
  label: string; // formatted period label
}

interface TimeSeriesChartProps {
  data: TimeSeriesDataPoint[];
  target?: number;
  color?: string;
  yAxisLabel?: string;
}

export default function TimeSeriesChart({
  data,
  target,
  color = '#0050A0',
  yAxisLabel,
}: TimeSeriesChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ left: 8, right: 20, top: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: '#6B7280' }}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#6B7280' }}
          label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft', style: { fontSize: 11, fill: '#9CA3AF' } } : undefined}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #E5E7EB',
            borderRadius: '6px',
            fontSize: '13px',
          }}
        />
        <Legend wrapperStyle={{ fontSize: '12px' }} />
        <Line
          type="monotone"
          dataKey="value"
          name="Value"
          stroke={color}
          strokeWidth={2}
          dot={{ fill: color, r: 3 }}
          activeDot={{ r: 5 }}
        />
        {target !== undefined && (
          <ReferenceLine
            y={target}
            stroke="#DC2626"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{ value: 'Target', position: 'right', fontSize: 11, fill: '#DC2626' }}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}
