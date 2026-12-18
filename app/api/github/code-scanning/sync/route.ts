import { NextResponse } from "next/server";
import { getDataSource } from "../../../../lib/dataSource";
import { CodeScanningAlertEntity } from "../../../../entities/CodeScanningAlertEntity";

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO; // format: owner/repo

  if (!token || !repo) {
    return NextResponse.json(
      { configured: false, message: "GITHUB_TOKEN or GITHUB_REPO not configured in environment variables." },
      { status: 400 }
    );
  }

  try {
    const dataSource = await getDataSource();
    const alertRepo = dataSource.getRepository(CodeScanningAlertEntity);

    // Call GitHub Code Scanning REST API with header version 2026-03-10
    const githubResponse = await fetch(`https://api.github.com/repos/${repo}/code-scanning/alerts`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2026-03-10",
      },
    });

    if (!githubResponse.ok) {
      const errorText = await githubResponse.text();
      return NextResponse.json(
        {
          configured: true,
          success: false,
          status: githubResponse.status,
          message: `Failed to fetch code scanning alerts from GitHub API: ${githubResponse.statusText}`,
          details: errorText,
        },
        { status: githubResponse.status }
      );
    }

    const alerts = (await githubResponse.json()) as Array<any>;
    let syncedCount = 0;

    for (const alert of alerts) {
      const alertNumber = alert.number;
      const state = alert.state || "open";
      const severity = alert.rule?.severity || null;
      const securitySeverityLevel = alert.rule?.security_severity_level || null;
      const ruleId = alert.rule?.id || null;
      const ruleName = alert.rule?.name || null;
      const ruleDescription = alert.rule?.description || null;
      const toolName = alert.tool?.name || null;
      const toolVersion = alert.tool?.version || null;

      const mostRecentInstance = alert.most_recent_instance || {};
      const commitSha = mostRecentInstance.commit_sha || null;
      const ref = mostRecentInstance.ref || null;
      const filePath = mostRecentInstance.location?.path || null;
      const startLine = mostRecentInstance.location?.start_line || null;
      const endLine = mostRecentInstance.location?.end_line || null;

      // Upsert into DB
      let entity = await alertRepo.findOne({ where: { alertNumber } });
      if (!entity) {
        entity = alertRepo.create({
          alertNumber,
          state,
          severity,
          securitySeverityLevel,
          ruleId,
          ruleName,
          ruleDescription,
          toolName,
          toolVersion,
          commitSha,
          ref,
          filePath,
          startLine,
          endLine,
          rawData: alert,
        });
      } else {
        // Update fields
        Object.assign(entity, {
          state,
          severity,
          securitySeverityLevel,
          ruleId,
          ruleName,
          ruleDescription,
          toolName,
          toolVersion,
          commitSha,
          ref,
          filePath,
          startLine,
          endLine,
          rawData: alert,
        });
      }

      await alertRepo.save(entity);
      syncedCount++;
    }

    // Fetch all alerts stored in DB to return maximum information
    const storedAlerts = await alertRepo.find({ order: { alertNumber: "DESC" } });

    return NextResponse.json({
      configured: true,
      success: true,
      totalFetchedFromGitHub: alerts.length,
      totalSyncedInDb: syncedCount,
      alerts: storedAlerts,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { configured: true, success: false, error: message },
      { status: 500 }
    );
  }
}
