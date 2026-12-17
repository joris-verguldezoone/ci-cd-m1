import { getDataSource } from "@/app/lib/dataSource";
import { PipelineArtifactEntity } from "@/app/entities/PipelineArtifactEntity";
import { PipelineIncidentEntity } from "@/app/entities/PipelineIncidentEntity";

export async function fetchAndStoreGitHubArtifactsAndIncidents() {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;

  if (!token || !repo) {
    throw new Error("GitHub token or repo not configured");
  }

  const response = await fetch(`https://api.github.com/repos/${repo}/actions/runs?per_page=50`, {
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

  const dataSource = await getDataSource();
  const artifactRepo = dataSource.getRepository(PipelineArtifactEntity);
  const incidentRepo = dataSource.getRepository(PipelineIncidentEntity);

  let storedArtifacts = 0;
  let storedIncidents = 0;

  for (const run of runs) {
    // Check if artifact already exists
    const existing = await artifactRepo.findOneBy({ runId: String(run.id) });
    if (!existing) {
      const artifact = artifactRepo.create({
        runId: String(run.id),
        workflowName: run.name || "Unknown",
        status: run.status,
        conclusion: run.conclusion || "unknown",
        rawData: run,
      });
      await artifactRepo.save(artifact);
      storedArtifacts++;

      // If failed, store incident
      if (run.conclusion === "failure") {
        const incident = incidentRepo.create({
          runId: String(run.id),
          workflowName: run.name || "Unknown",
          errorDetails: `Workflow failed with conclusion: ${run.conclusion}. Head SHA: ${run.head_sha}`,
        });
        await incidentRepo.save(incident);
        storedIncidents++;
      }
    }
  }

  return { totalFetched: runs.length, storedArtifacts, storedIncidents };
}
