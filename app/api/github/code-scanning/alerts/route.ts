import { NextResponse } from "next/server";
import { getDataSource } from "../../../../lib/dataSource";
import { CodeScanningAlertEntity } from "../../../../entities/CodeScanningAlertEntity";

export async function GET() {
  try {
    const dataSource = await getDataSource();
    const alertRepo = dataSource.getRepository(CodeScanningAlertEntity);

    const alerts = await alertRepo.find({
      order: {
        alertNumber: "DESC",
      },
    });

    return NextResponse.json({
      success: true,
      total: alerts.length,
      alerts,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message, alerts: [] },
      { status: 500 }
    );
  }
}
