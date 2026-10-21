import { Activity, LayoutDashboard, MonitorCog } from "lucide-react";

export default function AppSidebar({ connected }) {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-white/10 bg-slate-950 p-6 md:flex">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
          <MonitorCog size={24} />
        </div>
        <div>
          <h1 className="font-bold text-white">SysPulse</h1>
          <p className="text-xs text-slate-500">System Monitor</p>
        </div>
      </div>

      <p className="mb-3 mt-10 text-xs font-semibold uppercase tracking-widest text-slate-500">
        Workspace
      </p>

      <div className="flex items-center gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-300">
        <LayoutDashboard size={18} />
        Overview
      </div>

      <div className="mt-auto rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center gap-2 text-sm text-white">
          <Activity size={16} className={connected ? "text-emerald-400" : "text-rose-400"} />
          {connected ? "Connected" : "Disconnected"}
        </div>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          {connected
            ? "Live metrics are being received."
            : "Check your Node.js and Python servers."}
        </p>
      </div>
    </aside>
  );
}