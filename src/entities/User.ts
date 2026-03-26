import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type Address = { city: string; street: string };

@Entity({ name: 'user' })
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id!: number;

  @Column({ type: 'varchar', length: 50 })
  firstname!: string;

  @Column({ type: 'varchar', length: 50 })
  lastname!: string;

  @Column({ type: 'varchar', length: 50 })
  patronymic!: string;

  @Column({ type: 'date' })
  birthday!: string;

  @Column({ type: 'jsonb' })
  address!: Address;

  @Column({ type: 'varchar', length: 120 })
  email!: string;

  @Column({ type: 'text', nullable: true })
  info!: string | null;
}
