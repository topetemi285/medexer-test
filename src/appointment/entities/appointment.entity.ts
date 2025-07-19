import { ApiProperty } from '@nestjs/swagger';
import { UserEntity } from 'src/users/entities/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('appointment')
export class AppointmentEntity {
  @ApiProperty({ example: 1, description: 'Unique ID of the appointment' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    example: 'Ultima Clinic',
    description: 'Name of the hospital',
  })
  @Column()
  hospitalName: string;

  @ApiProperty({
    example: 'Bauchi Ring Road, Jos',
    description: 'Hospital address',
  })
  @Column()
  address: string;

  @ApiProperty({
    example: '2023-01-02T00:00:00.000Z',
    description: 'Date of the appointment',
  })
  @Column({ type: 'timestamp' })
  appointmentDate: Date;

  @ApiProperty({
    example: '2023-01-02T10:30:00.000Z',
    description: 'Time of the appointment',
  })
  @Column({ type: 'timestamp' })
  appointmentTime: Date;

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, (user) => user.appointment)
  user: UserEntity;
}
