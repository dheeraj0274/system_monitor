import { RefreshCw } from "lucide-react";
import { formatTimestamp } from "../../utils/formatter";

export default function Header({ onRefresh, connected, lastUpdated }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-8">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
          Monitoring / Overview
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
          System Overview
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Real-time system performance
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className={`h-2 w-2 rounded-full ${connected ? "bg-emerald-400" : "bg-rose-400"}`} />
        <span className="hidden text-xs text-slate-400 sm:inline">
          {connected ? formatTimestamp(lastUpdated) : "API offline"}
        </span>
        <button
          onClick={onRefresh}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-green-300 px-4 py-2.5 text-sm text-white transition hover:bg-white/10"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>
    </header>
  );
}