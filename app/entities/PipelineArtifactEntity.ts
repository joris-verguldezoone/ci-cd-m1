import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("pipeline_artifacts")
export class PipelineArtifactEntity {
  @PrimaryGeneratedColumn("uuid")
  readonly id!: string;

  @Column()
  readonly runId!: string;

  @Column()
  readonly workflowName!: string;

  @Column()
  readonly status!: string; // completed, in_progress

  @Column()
  readonly conclusion!: string; // success, failure, cancelled

  @Column({ type: "jsonb", nullable: true })
  readonly rawData!: object;

  @CreateDateColumn()
  readonly fetchedAt!: Date;
}
