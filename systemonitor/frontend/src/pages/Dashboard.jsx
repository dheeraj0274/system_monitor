import DashboardLayout from "../components/layout/DashboardLayout";
import Header from "../components/layout/Header";
import ResourceOverview from "../components/dashboard/ResourceOverview";
import ResourceChart from "../components/dashboard/ResourceChart";
import AlertsPanel from "../components/dashboard/AlertsPanel";
import { useSystemMetrics } from "../hooks/useSystemMetrics";

export default function Dashboard() {
  const {
    metrics,
    history,
    loading,
    connected,
    error,
    lastUpdated,
    refreshMetrics,
  } = useSystemMetrics();

  return (
    <DashboardLayout connected={connected}>
      <Header
        onRefresh={refreshMetrics}
        connected={connected}
        lastUpdated={lastUpdated}
      />

      <div className="space-y-6 p-5 sm:p-8">
        {loading && (
          <p className="text-sm text-slate-400">Loading system metrics...</p>
        )}

        <ResourceOverview metrics={metrics} history={history} />

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ResourceChart history={history} />
          </div>
          <AlertsPanel
            alerts={metrics.alerts}
            connected={connected}
            error={error}
          />
        </div>

        <footer className="border-t border-white/10 pt-5 text-xs text-slate-500">
          SysPulse · Local system monitoring · 2-second refresh interval
        </footer>
      </div>
    </DashboardLayout>
  );
}