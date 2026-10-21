
import { useCallback, useEffect, useState } from "react";
import { fetchSystemMetrics } from "../services/metricsApi";
import {
  REFRESH_INTERVAL,
  HISTORY_LIMIT,
} from "../config/constants";

const INITIAL_METRICS = {
  cpu: 0,
  ram: 0,
  disk: 0,
  gpu_3d: null,
  alerts: [],
  status: "loading",
};

export function useSystemMetrics() {
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const refreshMetrics = useCallback(async () => {
    try {
      const data = await fetchSystemMetrics();

      setMetrics(data);
      setConnected(true);
      setError(null);
      setLastUpdated(new Date());

      setHistory((previousHistory) => [
        ...previousHistory,
        {
          timestamp: new Date().toISOString(),
          cpu: data.cpu,
          ram: data.ram,
          disk: data.disk,
          gpu_3d: data.gpu_3d,
        },
      ].slice(-HISTORY_LIMIT));
    } catch (err) {
      setConnected(false);
      setError(err.message || "Unable to connect to the metrics API");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMetrics();

    const intervalId = setInterval(
      refreshMetrics,
      REFRESH_INTERVAL,
    );

    return () => clearInterval(intervalId);
  }, [refreshMetrics]);

  return {
    metrics,
    history,
    loading,
    connected,
    error,
    lastUpdated,
    refreshMetrics,
  };
}
