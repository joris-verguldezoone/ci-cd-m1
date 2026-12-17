import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("dora_raw_metrics")
export class DoraRawMetricEntity {
  @PrimaryGeneratedColumn("uuid")
  readonly id!: string;

  @Column({ type: "int" })
  readonly totalDeployments!: number;

  @Column({ type: "int" })
  readonly successfulDeployments!: number;

  @Column({ type: "int" })
  readonly failedDeployments!: number;

  @Column({ type: "float" })
  readonly averageLeadTimeHours!: number;

  @Column({ type: "float" })
  readonly averageMttrHours!: number;

  @CreateDateColumn()
  readonly recordedAt!: Date;
}
