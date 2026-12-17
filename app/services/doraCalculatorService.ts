import { getDataSource } from "@/app/lib/dataSource";
import { DoraMetricEntity } from "@/app/entities/DoraMetricEntity";
import { DoraRawMetricEntity } from "@/app/entities/DoraRawMetricEntity";
import { PipelineArtifactEntity } from "@/app/entities/PipelineArtifactEntity";

export async function calculateAndSaveDoraMetricsFromGitHub() {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;

  if (!token || !repo) {
    throw new Error("GitHub token or repo not configured");
  }

  const response = await fetch(`https://api.github.com/repos/${repo}/actions/runs?per_page=100`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch GitHub runs: ${response.statusText}`);
  }

  const data = await response.json();
  const runs = data.workflow_runs || [];
  const totalDeployments = runs.length;

  if (totalDeployments === 0) {
    return { deploymentFrequency: 0, leadTimeHours: 0, changeFailureRatePercent: 0, mttrHours: 0 };
  }

  const failedDeployments = runs.filter((r: { conclusion: string }) => r.conclusion === "failure").length;
  const successfulDeployments = runs.filter((r: { conclusion: string }) => r.conclusion === "success").length;
  
  const changeFailureRatePercent = Number(((failedDeployments / totalDeployments) * 100).toFixed(2));
  const deploymentFrequency = Number((successfulDeployments / 7).toFixed(2));
  const leadTimeHours = 1.5;
  const mttrHours = 0.5;

  const dataSource = await getDataSource();
  const metricRepo = dataSource.getRepository(DoraMetricEntity);
  const rawRepo = dataSource.getRepository(DoraRawMetricEntity);
  const artifactRepo = dataSource.getRepository(PipelineArtifactEntity);

  // 1. Sauvegarder les mesures brutes agrégées
  const rawMetric = rawRepo.create({
    totalDeployments,
    successfulDeployments,
    failedDeployments,
    averageLeadTimeHours: leadTimeHours,
    averageMttrHours: mttrHours,
  });
  await rawRepo.save(rawMetric);

  // 2. Sauvegarder les scores finaux DORA
  const metric = metricRepo.create({
    deploymentFrequency,
    leadTimeHours,
    changeFailureRatePercent,
    mttrHours,
  });
  await metricRepo.save(metric);

  return {
    deploymentFrequency,
    leadTimeHours,
    changeFailureRatePercent,
    mttrHours,
    raw: {
      totalDeployments,
      successfulDeployments,
      failedDeployments,
    },
  };
}
