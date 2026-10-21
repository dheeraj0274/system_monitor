import { AlertTriangle, CheckCircle2, WifiOff } from "lucide-react";

export default function AlertsPanel({ alerts, connected, error }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900 p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">System Alerts</h2>
        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
          {alerts.length} alerts
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {!connected ? (
          <div className="flex gap-3 rounded-xl border border-rose-400/20 bg-rose-400/5 p-4">
            <WifiOff className="shrink-0 text-rose-400" size={20} />
            <div>
              <p className="text-sm font-medium text-rose-300">
                API disconnected
              </p>
              <p className="mt-1 break-words text-xs text-slate-400">
                {error || "Waiting for the metrics server."}
              </p>
            </div>
          </div>
        ) : alerts.length === 0 ? (
          <div className="flex gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4">
            <CheckCircle2 className="shrink-0 text-emerald-400" size={20} />
            <div>
              <p className="text-sm font-medium text-emerald-300">
                All clear
              </p>
              <p className="mt-1 text-xs text-slate-400">
                No warnings reported by the system.
              </p>
            </div>
          </div>
        ) : (
          alerts.map((alert, index) => (
            <div
              key={`${alert}-${index}`}
              className="flex gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4"
            >
              <AlertTriangle className="shrink-0 text-amber-400" size={20} />
              <p className="break-words text-sm text-amber-100">{alert}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}