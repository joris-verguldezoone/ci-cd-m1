import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("pipeline_incidents")
export class PipelineIncidentEntity {
  @PrimaryGeneratedColumn("uuid")
  readonly id!: string;

  @Column()
  readonly runId!: string;

  @Column()
  readonly workflowName!: string;

  @Column()
  readonly errorDetails!: string;

  @CreateDateColumn()
  readonly detectedAt!: Date;
}
