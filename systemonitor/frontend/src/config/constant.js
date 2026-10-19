
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export const METRICS_ENDPOINT = `${API_BASE_URL}/metrics`;

export const REFRESH_INTERVAL = 2000;

export const HISTORY_LIMIT = 30;
