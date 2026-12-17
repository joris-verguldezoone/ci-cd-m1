import { NextResponse } from "next/server";

export async function GET() {
  const spec = {
    openapi: "3.0.0",
    info: {
      title: "OpenCode DORA & Pipeline API",
      version: "1.2.0",
      description: "API documentation for DORA metrics, raw metrics breakdown, pipeline artifacts, and incidents.",
    },
    paths: {
      "/api/dora": {
        get: {
          summary: "Get all saved DORA metrics records",
          responses: { "200": { description: "Successful response" } },
        },
      },
      "/api/dora/calculate": {
        post: {
          summary: "Trigger automatic GitHub run analysis, save raw metrics and DORA scores",
          responses: { "200": { description: "Calculated successfully" } },
        },
      },
      "/api/pipeline/sync": {
        post: {
          summary: "Fetch GitHub runs, store artifacts and log failures",
          responses: { "200": { description: "Synchronized successfully" } },
        },
      },
    },
    components: {
      schemas: {
        DoraMetric: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            deploymentFrequency: { type: "number" },
            leadTimeHours: { type: "number" },
            changeFailureRatePercent: { type: "number" },
            mttrHours: { type: "number" },
            calculatedAt: { type: "string", format: "date-time" },
          },
        },
        DoraRawMetric: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            totalDeployments: { type: "integer", example: 15 },
            successfulDeployments: { type: "integer", example: 12 },
            failedDeployments: { type: "integer", example: 3 },
            averageLeadTimeHours: { type: "number", example: 1.5 },
            averageMttrHours: { type: "number", example: 0.5 },
            recordedAt: { type: "string", format: "date-time" },
          },
        },
      },
    },
  };

  return NextResponse.json(spec);
}
