import { NextResponse } from "next/server";
import { calculateAndSaveDoraMetricsFromGitHub } from "@/app/services/doraCalculatorService";

export async function POST() {
  try {
    const result = await calculateAndSaveDoraMetricsFromGitHub();
    return NextResponse.json({ success: true, metrics: result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
