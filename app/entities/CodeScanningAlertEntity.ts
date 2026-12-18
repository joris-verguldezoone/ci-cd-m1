import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity("code_scanning_alerts")
export class CodeScanningAlertEntity {
  @PrimaryGeneratedColumn("uuid")
  readonly id!: string;

  @Column({ unique: true })
  readonly alertNumber!: number;

  @Column()
  readonly state!: string; // open, dismissed, fixed, closed

  @Column({ nullable: true })
  readonly severity!: string; // critical, high, medium, low, warning, note, error

  @Column({ nullable: true })
  readonly securitySeverityLevel!: string; // critical, high, medium, low

  @Column({ nullable: true })
  readonly ruleId!: string;

  @Column({ nullable: true })
  readonly ruleName!: string;

  @Column({ type: "text", nullable: true })
  readonly ruleDescription!: string;

  @Column({ nullable: true })
  readonly toolName!: string;

  @Column({ nullable: true })
  readonly toolVersion!: string;

  @Column({ nullable: true })
  readonly commitSha!: string;

  @Column({ nullable: true })
  readonly ref!: string;

  @Column({ nullable: true })
  readonly filePath!: string;

  @Column({ type: "int", nullable: true })
  readonly startLine!: number;

  @Column({ type: "int", nullable: true })
  readonly endLine!: number;

  @Column({ type: "jsonb", nullable: true })
  readonly rawData!: object;

  @CreateDateColumn()
  readonly createdAtDb!: Date;

  @UpdateDateColumn()
  readonly updatedAtDb!: Date;
}
