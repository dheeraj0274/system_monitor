import { Activity, Cpu, HardDrive, MemoryStick, Monitor } from "lucide-react";
import { formatPercentage, getResourceStatus } from "../../utils/formatter";

const icons = {
  cpu: Cpu,
  ram: MemoryStick,
  disk: HardDrive,
  gpu_3d: Monitor,
};

const colors = {
  cpu: "text-cyan-400",
  ram: "text-violet-400",
  disk: "text-emerald-400",
  gpu_3d: "text-amber-400",
};

export default function MetricCard({ type, title, value, subtitle, history = [] }) {
  const Icon = icons[type] || Activity;
  const status = getResourceStatus(value);
  const percentage =
    value == null || !Number.isFinite(Number(value))
      ? 0
      : Math.min(100, Math.max(0, Number(value)));

  return (
    <article className="rounded-2xl border border-white/10 bg-slate-900 p-5 transition hover:border-white/20">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <h3 className="mt-3 text-3xl font-semibold text-white">
            {formatPercentage(value)}
          </h3>
        </div>

        <div className={`rounded-xl bg-white/5 p-3 ${colors[type] || "text-white"}`}>
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            status === "Critical"
              ? "bg-rose-400"
              : status === "High"
                ? "bg-amber-400"
                : "bg-cyan-400"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-3 flex justify-between gap-2 text-xs">
        <span className="text-slate-500">{subtitle}</span>
        <span className="text-slate-300">{status}</span>
      </div>

      <div className={`mt-4 flex h-10 items-end gap-1 ${colors[type] || "text-white"}`}>
        {history.slice(-15).map((point, index) => {
          const reading = point[type];
          const height =
            reading == null ? 3 : Math.max(3, Math.min(40, Number(reading) * 0.4));

          return (
            <div
              key={`${point.timestamp}-${index}`}
              className="flex-1 rounded-t-sm bg-current opacity-70"
              style={{ height: `${height}px` }}
              title={formatPercentage(reading)}
            />
          );
        })}
      </div>
    </article>
  );
}