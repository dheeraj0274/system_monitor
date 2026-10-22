
import { useState } from "react";
import { Activity, ShieldCheck, Monitor, ArrowRight } from "lucide-react";

export default function ConsentScreen({ onAccept }) {
  const [accepted, setAccepted] = useState(false);

  function handleContinue() {
    if (!accepted) return;
    onAccept();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d18] px-4 py-10 text-slate-200">
      <section className="w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl sm:p-9">
        <div className="mb-7 flex items-center gap-3">
          <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-400">
            <Activity size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">SysPulse</h1>
            <p className="text-sm text-slate-400">Your PC, in real time.</p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white">
            Welcome to SysPulse
          </h2>
          <p className="mt-2 leading-6 text-slate-400">
            Monitor your computer's CPU, memory, disk and supported GPU
            activity from one dashboard.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3 rounded-xl border border-white/10 p-4">
            <Monitor className="mt-1 shrink-0 text-cyan-400" size={22} />
            <div>
              <h3 className="font-medium text-white">Local monitoring</h3>
              <p className="mt-1 text-sm leading-5 text-slate-400">
                SysPulse connects to a monitoring agent running on your own
                computer. The current version is designed to read metrics
                locally, not upload them to a SysPulse cloud API.
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-white/10 p-4">
            <ShieldCheck className="mt-1 shrink-0 text-emerald-400" size={22} />
            <div>
              <h3 className="font-medium text-white">You stay in control</h3>
              <p className="mt-1 text-sm leading-5 text-slate-400">
                Your browser may ask you to allow access to a local service.
                You can deny it, and you can stop using SysPulse at any time.
              </p>
            </div>
          </div>
        </div>

        <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl bg-white/5 p-4">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
            className="mt-1 size-4 accent-cyan-400"
          />
          <span className="text-sm leading-6 text-slate-300">
            I have read and agree to the{" "}
            <a
              href="/terms.html"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 underline"
            >
              Terms & Conditions
            </a>{" "}
            and{" "}
            <a
              href="/privacy.html"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 underline"
            >
              Privacy Policy
            </a>
            .
          </span>
        </label>

        <button
          type="button"
          disabled={!accepted}
          onClick={handleContinue}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue to setup
          <ArrowRight size={18} />
        </button>

        <p className="mt-4 text-center text-xs text-slate-500">
          Consent is saved on this device. You can clear it by clearing this
          site's data.
        </p>
      </section>
    </main>
  );
}
