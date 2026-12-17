import { NextResponse } from "next/server";
import { fetchAndStoreGitHubArtifactsAndIncidents } from "@/app/services/pipelineStorageService";

export async function POST() {
  try {
    const result = await fetchAndStoreGitHubArtifactsAndIncidents();
    return NextResponse.json({ success: true, ...result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
