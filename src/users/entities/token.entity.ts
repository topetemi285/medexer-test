import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('token')
export class TokenEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: string;

  @ApiProperty({ example: 'FORGOT-PASSWORD' })
  @Column({ nullable: false, default: 'FORGOT-PASSWORD' })
  tokenType: string;

  @ApiProperty({ example: '1234' })
  @Column({ nullable: false, unique: true })
  token: string;

  @ApiProperty({ example: '2023-01-01T00:00:00.000Z' })
  @CreateDateColumn({ nullable: true })
  createdAt: Date;

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, (user) => user.token, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  user: UserEntity;
}
