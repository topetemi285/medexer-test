import { ApiProperty } from '@nestjs/swagger';
import { AppointmentEntity } from 'src/appointment/entities/appointment.entity';
import { UserEntity } from 'src/users/entities/user.entity';
import {
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity({ name: 'medical' })
export class MedicalEntity {
  @PrimaryGeneratedColumn()
  @ApiProperty({
    description: 'Unique identifier for the medical record',
    example: 1,
  })
  id: number;

  @Column()
  @ApiProperty({
    description: 'Name of the medical record',
    example: 'Blood Test',
  })
  summary: string;

  @Column('text')
  @ApiProperty({
    description: 'Detailed content of the medical record',
    example: 'This is a detailed description of the blood test conducted.',
  })
  content: string;
  @CreateDateColumn()
  @ApiProperty({
    description: 'Timestamp when the medical record was created',
    example: '2023-10-01T12:00:00Z',
  })
  createdAt: Date;

  @ManyToOne(() => UserEntity, (user) => user.reports)
  @ApiProperty({
    description: 'User associated with the medical record',
    type: () => UserEntity,
  })
  user: UserEntity;

  @ManyToOne(() => AppointmentEntity, (appointment) => appointment.reports)
  @ApiProperty({ type: () => AppointmentEntity })
  appointment: AppointmentEntity;
}
