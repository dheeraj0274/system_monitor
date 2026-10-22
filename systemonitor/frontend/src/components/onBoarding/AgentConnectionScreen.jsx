
import { useState } from "react";
import { Activity, CheckCircle2, CircleAlert, RefreshCw } from "lucide-react";
import { fetchSystemMetrics } from "../../services/metricsApi";

export default function AgentConnectionScreen({ onConnected }) {
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  async function connectAgent() {
    setChecking(true);
    setError("");

    try {
      await fetchSystemMetrics();
      onConnected();
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the local monitoring agent."
      );
    } finally {
      setChecking(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d18] px-4 py-10 text-slate-200">
      <section className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900 p-7 text-center shadow-2xl sm:p-9">
        <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400">
          <Activity size={32} />
        </div>

        <h1 className="text-2xl font-bold text-white">
          Connect your computer
        </h1>

        <p className="mt-3 leading-6 text-slate-400">
          SysPulse needs its local monitoring agent to read this computer's
          metrics. The agent must be installed and running on this PC.
        </p>

        <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-left">
          <h2 className="font-medium text-white">Before connecting</h2>
          <ol className="mt-2 list-inside list-decimal space-y-2 text-sm text-slate-400">
            <li>Install the official SysPulse local agent.</li>
            <li>Make sure the agent is running.</li>
            <li>Allow local-device access in your browser if prompted.</li>
          </ol>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 flex gap-3 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-left"
          >
            <CircleAlert className="mt-0.5 shrink-0 text-amber-400" size={20} />
            <div>
              <p className="font-medium text-amber-300">
                Agent connection failed
              </p>
              <p className="mt-1 break-words text-sm text-slate-300">
                {error}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Start the local agent, check browser permissions, then retry.
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={connectAgent}
          disabled={checking}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-wait disabled:opacity-60"
        >
          {checking ? (
            <>
              <RefreshCw className="animate-spin" size={18} />
              Connecting...
            </>
          ) : (
            <>
              <CheckCircle2 size={18} />
              Connect to this PC
            </>
          )}
        </button>

        <p className="mt-4 text-xs text-slate-500">
          Connection uses your local agent at localhost:5001.
        </p>
      </section>
    </main>
  );
}
