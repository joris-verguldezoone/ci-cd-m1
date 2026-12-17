export interface DoraMetrics {
  readonly deploymentFrequency: number;
  readonly leadTimeHours: number;
  readonly changeFailureRatePercent: number;
  readonly mttrHours: number;
  readonly lastUpdated: string;
}

export function fetchDoraMetrics(): DoraMetrics {
  return {
    deploymentFrequency: 4.2,
    leadTimeHours: 2.5,
    changeFailureRatePercent: 1.8,
    mttrHours: 0.4,
    lastUpdated: "2026-12-17T00:00:00.000Z",
  };
}
