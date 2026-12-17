import { NextResponse } from "next/server";

export async function GET() {
  const spec = {
    openapi: "3.0.0",
    info: {
      title: "OpenCode DORA & Pipeline API",
      version: "1.1.0",
      description: "API documentation for DORA metrics, pipeline artifacts, pipeline incidents, and database schemas.",
    },
    paths: {
      "/api/dora": {
        get: {
          summary: "Get all saved DORA metrics records",
          responses: { "200": { description: "Successful response" } },
        },
        post: {
          summary: "Create a new DORA metric record",
          responses: { "200": { description: "Metric created" } },
        },
      },
      "/api/dora/calculate": {
        post: {
          summary: "Trigger automatic GitHub run analysis and save DORA metrics",
          responses: { "200": { description: "Metrics calculated and saved" } },
        },
      },
      "/api/pipeline/sync": {
        post: {
          summary: "Fetch GitHub Actions runs, store artifacts and log failures as pipeline incidents",
          responses: { "200": { description: "Artifacts and incidents synchronized" } },
        },
      },
      "/api/database/schema": {
        get: {
          summary: "Inspect database tables and column schemas",
          responses: { "200": { description: "Table metadata returned" } },
        },
      },
      "/api/github/sync": {
        get: {
          summary: "Sync and check GitHub Actions runs status",
          responses: { "200": { description: "GitHub status returned" } },
        },
      },
    },
    components: {
      schemas: {
        DoraMetric: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            deploymentFrequency: { type: "number", example: 4.2 },
            leadTimeHours: { type: "number", example: 2.5 },
            changeFailureRatePercent: { type: "number", example: 1.8 },
            mttrHours: { type: "number", example: 0.4 },
            calculatedAt: { type: "string", format: "date-time" },
          },
        },
        PipelineArtifact: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            runId: { type: "string", example: "50037421059" },
            workflowName: { type: "string", example: "SonarQube analysis" },
            status: { type: "string", example: "completed" },
            conclusion: { type: "string", example: "failure" },
            rawData: { type: "object" },
            fetchedAt: { type: "string", format: "date-time" },
          },
        },
        PipelineIncident: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            runId: { type: "string", example: "50037421059" },
            workflowName: { type: "string", example: "SonarQube analysis" },
            errorDetails: { type: "string", example: "Workflow failed with conclusion: failure." },
            detectedAt: { type: "string", format: "date-time" },
          },
        },
      },
    },
  };

  return NextResponse.json(spec);
}
