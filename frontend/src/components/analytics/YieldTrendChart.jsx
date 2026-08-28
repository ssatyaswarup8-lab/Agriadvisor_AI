import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const YieldTrendChart = ({ data }) => {
  if (!data?.length) {
    return (
      <p className="text-sm text-gray-400">
        Not enough yield data yet to show a trend.
      </p>
    );
  }

  const formatted = data.map((d) => ({
    ...d,
    dateLabel: new Date(d.date).toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    }),
  }));

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={formatted}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#f1f5f9"
          />

          <XAxis
            dataKey="dateLabel"
            tick={{ fontSize: 11 }}
            stroke="#94a3b8"
          />

          <YAxis
            tick={{ fontSize: 11 }}
            stroke="#94a3b8"
            label={{
              value: "Yield (qtl/acre)",
              angle: -90,
              fontSize: 10,
            }}
          />

          <Tooltip
            contentStyle={{
              fontSize: 12,
              borderRadius: 8,
            }}
            formatter={(value, name, props) => [
              `${value} qtl/acre`,
              props.payload.cropName,
            ]}
          />

          <Line
            type="monotone"
            dataKey="yieldAmount"
            stroke="#16a34a"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default YieldTrendChart;