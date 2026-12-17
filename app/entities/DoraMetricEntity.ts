import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("dora_metrics")
export class DoraMetricEntity {
  @PrimaryGeneratedColumn("uuid")
  readonly id!: string;

  @Column({ type: "float" })
  readonly deploymentFrequency!: number;

  @Column({ type: "float" })
  readonly leadTimeHours!: number;

  @Column({ type: "float" })
  readonly changeFailureRatePercent!: number;

  @Column({ type: "float" })
  readonly mttrHours!: number;

  @CreateDateColumn()
  readonly calculatedAt!: Date;
}
