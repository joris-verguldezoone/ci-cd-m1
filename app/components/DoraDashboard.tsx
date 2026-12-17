import { DoraMetrics, fetchLatestDoraMetrics } from "../services/doraDbService";

export default async function DoraDashboard() {
  const metrics: DoraMetrics = await fetchLatestDoraMetrics();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl my-6">
      <MetricCard title="Deployment Frequency" value={`${metrics.deploymentFrequency} / day`} description="High performer target" />
      <MetricCard title="Lead Time for Changes" value={`${metrics.leadTimeHours} hrs`} description="Commit to production" />
      <MetricCard title="Change Failure Rate" value={`${metrics.changeFailureRatePercent}%`} description="Failed deployments" />
      <MetricCard title="MTTR" value={`${metrics.mttrHours} hrs`} description="Mean time to recovery" />
    </div>
  );
}

function MetricCard({ title, value, description }: { readonly title: string; readonly value: string; readonly description: string }) {
  return (
    <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm flex flex-col justify-between">
      <div>
        <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</h3>
        <p className="text-3xl font-bold mt-2 text-zinc-900 dark:text-zinc-100">{value}</p>
      </div>
      <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-4">{description}</p>
    </div>
  );
}
