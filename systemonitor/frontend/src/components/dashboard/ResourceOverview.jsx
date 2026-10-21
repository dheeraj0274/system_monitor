import MetricCard from "./MetricCard";

const resources = [
  {
    type: "cpu",
    title: "CPU Usage",
    subtitle: "Processor utilization",
  },
  {
    type: "ram",
    title: "Memory Usage",
    subtitle: "RAM utilization",
  },
  {
    type: "disk",
    title: "Disk Usage",
    subtitle: "System drive",
  },
  {
    type: "gpu_3d",
    title: "GPU 3D",
    subtitle: "3D engine estimate",
  },
];

export default function ResourceOverview({ metrics, history }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {resources.map((resource) => (
        <MetricCard
          key={resource.type}
          {...resource}
          value={metrics[resource.type]}
          history={history}
        />
      ))}
    </section>
  );
}