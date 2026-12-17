import { NextResponse } from "next/server";
import { getDataSource } from "@/app/lib/dataSource";
import { DoraMetricEntity } from "@/app/entities/DoraMetricEntity";

export async function GET() {
  try {
    const dataSource = await getDataSource();
    const repo = dataSource.getRepository(DoraMetricEntity);
    const metadata = repo.metadata;

    const schema = metadata.columns.map((col) => ({
      name: col.propertyName,
      type: typeof col.type === "function" ? col.type.name : col.type,
      isPrimary: col.isPrimary,
      isNullable: col.isNullable,
    }));

    return NextResponse.json({
      success: true,
      tableName: metadata.tableName,
      columns: schema,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
