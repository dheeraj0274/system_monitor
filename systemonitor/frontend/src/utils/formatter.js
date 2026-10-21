export function formatPercentage(value) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "--";
  }

  return `${Number(value).toFixed(1)}%`;
}

export function formatTimestamp(date) {
  if (!date) return "Not updated yet";

  return new Date(date).toLocaleTimeString();
}

export function getResourceStatus(value) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "Unavailable";
  }

  if (value >= 90) return "Critical";
  if (value >= 75) return "High";

  return "Normal";
}