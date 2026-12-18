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
      "/api/github/code-scanning/sync": {
        get: {
          summary: "Fetch and synchronize GitHub Code Scanning alerts into the database",
          description: "Fetches security alerts from the GitHub Code Scanning REST API (version 2026-03-10), stores/upserts them with full metadata into PostgreSQL, and returns all stored alerts.",
          responses: {
            "200": {
              description: "Code scanning alerts synchronized successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      configured: { type: "boolean" },
                      success: { type: "boolean" },
                      totalFetchedFromGitHub: { type: "integer" },
                      totalSyncedInDb: { type: "integer" },
                      alerts: {
                        type: "array",
                        items: {
                          $ref: "#/components/schemas/CodeScanningAlert",
                        },
                      },
                    },
                  },
                },
              },
            },
            "400": { description: "Missing GitHub configuration" },
            "500": { description: "Internal server error or GitHub API failure" },
          },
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
        CodeScanningAlert: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            alertNumber: { type: "integer", example: 42 },
            state: { type: "string", example: "open", enum: ["open", "dismissed", "fixed", "closed"] },
            severity: { type: "string", example: "high", enum: ["critical", "high", "medium", "low", "warning", "note", "error"] },
            securitySeverityLevel: { type: "string", example: "high", enum: ["critical", "high", "medium", "low"] },
            ruleId: { type: "string", example: "js/sql-injection" },
            ruleName: { type: "string", example: "SQL injection vulnerability" },
            ruleDescription: { type: "string", example: "Untrusted input concatenated into SQL query." },
            toolName: { type: "string", example: "CodeQL" },
            toolVersion: { type: "string", example: "2.16.3" },
            commitSha: { type: "string", example: "8f4b7f84864484a7bf31766abe9204da3cbe65b3" },
            ref: { type: "string", example: "refs/heads/main" },
            filePath: { type: "string", example: "app/services/doraDbService.ts" },
            startLine: { type: "integer", example: 24 },
            endLine: { type: "integer", example: 28 },
            rawData: { type: "object", description: "Full original JSON payload from GitHub API" },
            createdAtDb: { type: "string", format: "date-time" },
            updatedAtDb: { type: "string", format: "date-time" },
          },
        },
      },
    },
  };

  return NextResponse.json(spec);
}
