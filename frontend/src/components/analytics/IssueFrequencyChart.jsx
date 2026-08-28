import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const IssueFrequencyChart = ({ data }) => {
  if (!data?.length) {
    return (
      <p className="text-sm text-gray-400">
        No recurring issues recorded — good sign!
      </p>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#f1f5f9"
          />
          <XAxis
            type="number"
            tick={{ fontSize: 11 }}
            stroke="#94a3b8"
            allowDecimals={false}
          />
          <YAxis
            type="category"
            dataKey="issue"
            tick={{ fontSize: 11 }}
            stroke="#94a3b8"
            width={100}
          />
          <Tooltip
            contentStyle={{
              fontSize: 12,
              borderRadius: 8,
            }}
          />
          <Bar
            dataKey="count"
            fill="#f59e0b"
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default IssueFrequencyChart;