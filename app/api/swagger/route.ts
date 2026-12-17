import { NextResponse } from "next/server";

export async function GET() {
  const spec = {
    openapi: "3.0.0",
    info: {
      title: "OpenCode DORA & Agents API",
      version: "1.0.0",
      description: "API documentation for DORA metrics, database schema and GitHub synchronization.",
    },
    paths: {
      "/api/dora": {
        get: {
          summary: "Get all saved DORA metrics records",
          responses: {
            "200": { description: "Successful response" },
          },
        },
        post: {
          summary: "Create a new DORA metric record",
          responses: {
            "200": { description: "Metric created" },
          },
        },
      },
      "/api/dora/calculate": {
        post: {
          summary: "Trigger automatic GitHub run analysis and save DORA metrics",
          responses: {
            "200": { description: "Metrics calculated and saved" },
          },
        },
      },
      "/api/database/schema": {
        get: {
          summary: "Inspect database tables and column schemas",
          responses: {
            "200": { description: "Table metadata returned" },
          },
        },
      },
      "/api/github/sync": {
        get: {
          summary: "Sync and check GitHub Actions runs status",
          responses: {
            "200": { description: "GitHub status returned" },
          },
        },
      },
    },
  };

  return NextResponse.json(spec);
}
