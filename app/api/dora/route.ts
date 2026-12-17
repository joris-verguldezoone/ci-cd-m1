import { NextResponse } from "next/server";
import { getDataSource } from "@/app/lib/dataSource";
import { DoraMetricEntity } from "@/app/entities/DoraMetricEntity";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const dataSource = await getDataSource();
    const repo = dataSource.getRepository(DoraMetricEntity);

    const metric = repo.create({
      deploymentFrequency: body.deploymentFrequency,
      leadTimeHours: body.leadTimeHours,
      changeFailureRatePercent: body.changeFailureRatePercent,
      mttrHours: body.mttrHours,
    });

    await repo.save(metric);
    return NextResponse.json({ success: true, data: metric });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
