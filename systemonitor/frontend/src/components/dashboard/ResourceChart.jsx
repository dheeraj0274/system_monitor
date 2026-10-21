import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const chartColors = {
  cpu: "#22d3ee",
  ram: "#a78bfa",
  disk: "#34d399",
  gpu_3d: "#fbbf24",
};

export default function ResourceChart({ history }) {
  const data = history.map((point) => ({
    ...point,
    time: new Date(point.timestamp).toLocaleTimeString(),
  }));

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900 p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">Resource Activity</h2>
        <p className="mt-1 text-sm text-slate-400">
          Recent readings · Auto-refresh every 2 seconds
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#263244" strokeDasharray="4 4" />
            <XAxis
              dataKey="time"
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              minTickGap={25}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip
              contentStyle={{
                background: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "12px",
              }}
              formatter={(value, name) => [
                value == null ? "--" : `${Number(value).toFixed(1)}%`,
                name,
              ]}
            />
            {Object.entries(chartColors).map(([key, color]) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={key.toUpperCase()}
                stroke={color}
                strokeWidth={2}
                dot={false}
                connectNulls={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}