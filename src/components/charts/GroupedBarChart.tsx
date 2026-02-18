import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export interface GroupedBarDataPoint {
  name: string;
  [squad: string]: string | number;
}

interface GroupedBarChartProps {
  data: GroupedBarDataPoint[];
  squads: string[];
  colors?: string[];
}

const DEFAULT_COLORS = [
  '#2563EB', '#0D9488', '#D97706', '#7C3AED',
  '#DC2626', '#059669', '#4F46E5', '#DB2777',
];

export default function GroupedBarChart({ data, squads, colors = DEFAULT_COLORS }: GroupedBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ left: 8, right: 20, top: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6B7280' }} />
        <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #E5E7EB',
            borderRadius: '6px',
            fontSize: '13px',
          }}
        />
        <Legend wrapperStyle={{ fontSize: '12px' }} />
        {squads.map((squad, i) => (
          <Bar
            key={squad}
            dataKey={squad}
            fill={colors[i % colors.length]}
            radius={[2, 2, 0, 0]}
            barSize={16}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
