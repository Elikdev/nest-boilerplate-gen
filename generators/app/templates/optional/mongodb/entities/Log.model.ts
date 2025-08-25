import { Entity, ObjectIdColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('logs')
export class Log {
  @ObjectIdColumn()
  id: string;

  @Column()
  logId: string;

  @Column()
  service: string;

  @Column()
  request: string;

  @Column()
  response: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
