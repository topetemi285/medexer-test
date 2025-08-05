import { ApiProperty } from '@nestjs/swagger';
import { AppointmentEntity } from 'src/appointment/entities/appointment.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Roles } from 'utils/common/user-roles.enum';

@Entity('center')
export class DonationCenterEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ApiProperty({
    example: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
  })
  @Column({
    nullable: true,
    default: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
  })
  hospitalLogo: string;

  @ApiProperty({ example: 'Medexer Health Center' })
  @Column()
  hospitalName: string;

  @ApiProperty({ example: 'This is a good donation center' })
  @Column()
  shortDescription: string;

  @ApiProperty({ example: 'This is a long description about the center' })
  @Column()
  longDescription: string;

  @ApiProperty({ example: 'donationcenter@gmail.com' })
  @Column({ unique: true, nullable: false, default: '' })
  centerEmail: string;

  @ApiProperty({ example: '+2348138303723' })
  @Column()
  phone: string;

  @ApiProperty({ example: 'hashed_password_string', writeOnly: true })
  @Column({ nullable: false, default: '' })
  password: string;

  @ApiProperty({ example: 'bauchi ring road, jos' })
  @Column()
  address: string;

  @ApiProperty({ example: 'N0. 45' })
  @Column()
  buildingNumber: string;

  @ApiProperty({ example: 'Plateau State' })
  @Column()
  state: string;

  @ApiProperty({ example: 'Jos-North' })
  @Column()
  localGovernment: string;

  @ApiProperty({ example: 'Beside Saint Finbars, Rayfield' })
  @Column()
  nearestLandmark: string;

  @ApiProperty({
    example: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
  })
  @Column({
    nullable: true,
    default: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
  })
  cac: string;

  @ApiProperty({
    example: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
  })
  @Column({
    nullable: true,
    default: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
  })
  proofOfAddress: string;

  @ApiProperty({ example: '6.5244' })
  @Column({ nullable: true, default: '' })
  latitude: string;

  @ApiProperty({ example: '3.3792' })
  @Column({ nullable: true, default: '' })
  longitude: string;

  @ApiProperty({ example: '2023-01-01T00:00:00.000Z' })
  @CreateDateColumn({ nullable: true })
  createdAt: Date;

  @ApiProperty({ example: '2023-01-02T00:00:00.000Z' })
  @UpdateDateColumn({ nullable: true })
  updatedAt: Date;

  @ApiProperty({ enum: Roles, isArray: true, example: [Roles.CENTER] })
  @Column({ type: 'enum', enum: Roles, array: true, default: [Roles.CENTER] })
  role: Roles[];

  @ApiProperty({ type: () => AppointmentEntity })
  @OneToMany(() => AppointmentEntity, (appointment) => appointment.center)
  appointment: AppointmentEntity;
}
