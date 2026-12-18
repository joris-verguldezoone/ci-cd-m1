import "reflect-metadata";
import { DataSource } from "typeorm";
import { DoraMetricEntity } from "../entities/DoraMetricEntity";
import { DoraRawMetricEntity } from "../entities/DoraRawMetricEntity";
import { PipelineArtifactEntity } from "../entities/PipelineArtifactEntity";
import { PipelineIncidentEntity } from "../entities/PipelineIncidentEntity";
import { CodeScanningAlertEntity } from "../entities/CodeScanningAlertEntity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "cicd_dora",
  synchronize: true,
  logging: false,
  entities: [DoraMetricEntity, DoraRawMetricEntity, PipelineArtifactEntity, PipelineIncidentEntity, CodeScanningAlertEntity],
  migrations: [],
  subscribers: [],
});

let isInitialized = false;

export async function getDataSource(): Promise<DataSource> {
  if (!isInitialized) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    isInitialized = true;
  }
  return AppDataSource;
}
