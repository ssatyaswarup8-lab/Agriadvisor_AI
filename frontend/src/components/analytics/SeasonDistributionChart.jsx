import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#16a34a",
  "#0ea5e9",
  "#f59e0b",
  "#a855f7",
  "#ef4444",
];

const SeasonDistributionChart = ({ data }) => {
  if (!data?.length) {
    return (
      <p className="text-sm text-gray-400">
        No season data recorded yet.
      </p>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="season"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label={({ season, count }) => `${season} (${count})`}
            labelLine={false}
            fontSize={11}
          >
            {data.map((_, i) => (
              <Cell
                key={i}
                fill={COLORS[i % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              fontSize: 12,
              borderRadius: 8,
            }}
          />

          <Legend
            wrapperStyle={{
              fontSize: 11,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SeasonDistributionChart;