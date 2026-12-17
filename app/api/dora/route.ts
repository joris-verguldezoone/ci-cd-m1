import { NextResponse } from "next/server";
import { getDataSource } from "@/app/lib/dataSource";
import { DoraMetricEntity } from "@/app/entities/DoraMetricEntity";

/**
 * @openapi
 * /api/dora:
 *   get:
 *     description: Retrieve all stored DORA metrics
 *     responses:
 *       200:
 *         description: Returns a list of DORA metrics records.
 */
export async function GET() {
  try {
    const dataSource = await getDataSource();
    const repo = dataSource.getRepository(DoraMetricEntity);
    const items = await repo.find({ order: { calculatedAt: "DESC" } });
    return NextResponse.json({ success: true, data: items });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
