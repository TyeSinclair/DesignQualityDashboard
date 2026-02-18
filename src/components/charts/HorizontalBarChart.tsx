import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
} from 'recharts';

export interface HBarItem {
  name: string;
  value: number;
  target: number;
  color?: string;
}

interface HorizontalBarChartProps {
  data: HBarItem[];
  color?: string;
}

export default function HorizontalBarChart({ data, color = '#2563EB' }: HorizontalBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(200, data.length * 40 + 40)}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 20, top: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F3F4F6" />
        <XAxis type="number" tick={{ fontSize: 11, fill: '#6B7280' }} />
        <YAxis
          type="category"
          dataKey="name"
          width={160}
          tick={{ fontSize: 12, fill: '#374151' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #E5E7EB',
            borderRadius: '6px',
            fontSize: '13px',
          }}
          formatter={(value) => `${Number(value)}`}
        />
        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color ?? color} fillOpacity={0.85} />
          ))}
        </Bar>
        {data.map((entry, i) => (
          <ReferenceLine
            key={i}
            x={entry.target}
            stroke="#DC2626"
            strokeDasharray="3 3"
            strokeWidth={1}
            ifOverflow="extendDomain"
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
