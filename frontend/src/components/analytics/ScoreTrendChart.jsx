import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ScoreTrendChart = ({ data }) => {
  if (!data?.length) {
    return (
      <p className="text-sm text-gray-400">
        No recommendation history yet.
      </p>
    );
  }

  const formatted = data.map((d) => ({
    ...d,
    dateLabel: new Date(d.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
  }));

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={formatted}>
          <defs>
            <linearGradient
              id="scoreGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#16a34a"
                stopOpacity={0.3}
              />
              <stop
                offset="95%"
                stopColor="#16a34a"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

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
            domain={[0, 100]}
            tick={{ fontSize: 11 }}
            stroke="#94a3b8"
          />

          <Tooltip
            contentStyle={{
              fontSize: 12,
              borderRadius: 8,
            }}
            formatter={(value, name, props) => [
              `${value}/100`,
              props.payload.cropName,
            ]}
          />

          <Area
            type="monotone"
            dataKey="score"
            stroke="#16a34a"
            fill="url(#scoreGradient)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreTrendChart;