import { NextResponse } from "next/server";

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;

  if (!token || !repo) {
    return NextResponse.json({ configured: false, message: "GitHub token or repo not configured in .env" });
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/actions/runs`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
    });

    if (!response.ok) {
      return NextResponse.json({ configured: true, success: false, status: response.status });
    }

    const data = await response.json();
    return NextResponse.json({ configured: true, success: true, runsCount: data.total_count });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ configured: true, success: false, error: message }, { status: 500 });
  }
}
