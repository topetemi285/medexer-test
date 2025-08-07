import { ApiProperty } from '@nestjs/swagger';
import { KycEntity } from 'src/kyc/entities/kyc.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Roles } from 'utils/common/user-roles.enum';
import { TokenEntity } from './token.entity';
import { AppointmentEntity } from 'src/appointment/entities/appointment.entity';
import { MedicalEntity } from 'src/medical/entities/medical.entity';

@Entity('users')
export class UserEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn({
    type: 'bigint',
  })
  id: number;

  @ApiProperty({ example: 'John' })
  @Column()
  firstName: string;

  @ApiProperty({ example: 'Doe' })
  @Column()
  lastName: string;

  @ApiProperty({ example: 'john1@gmail.com' })
  @Column({ unique: true, nullable: false, default: '' })
  email: string;

  @ApiProperty({ example: '+2348138303723' })
  @Column()
  phone: string;

  @ApiProperty({ example: 'hashed_password_string', writeOnly: true })
  @Column({ nullable: false, default: '' })
  password: string;

  @ApiProperty({ example: 'MED-123' })
  @Column({ nullable: true, default: '' })
  referralCode: string;

  @ApiProperty({ example: 'Lagos' })
  @Column({ nullable: true, default: '' })
  state: string;

  @ApiProperty({ example: 'Ikeja' })
  @Column({ nullable: true, default: '' })
  stateArea: string;

  @ApiProperty({ example: '6.5244' })
  @Column({ nullable: true, default: '' })
  latitude: string;

  @ApiProperty({ example: '3.3792' })
  @Column({ nullable: true, default: '' })
  longitude: string;

  @ApiProperty({
    example: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
  })
  @Column({
    nullable: true,
    default: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
  })
  profilePhoto: string;
  @ApiProperty({ enum: Roles, isArray: true, example: [Roles.USER] })
  @Column({ type: 'enum', enum: Roles, array: true, default: [Roles.USER] })
  role: Roles[];

  @ApiProperty({ example: '2023-01-01T00:00:00.000Z' })
  @CreateDateColumn({ nullable: true })
  createdAt: Date;

  @ApiProperty({ example: '2023-01-02T00:00:00.000Z' })
  @UpdateDateColumn({ nullable: true })
  updatedAt: Date;

  @ApiProperty({ type: () => KycEntity })
  @OneToOne(() => KycEntity, (kyc) => kyc.user)
  kyc: KycEntity;

  @ApiProperty({ type: () => TokenEntity })
  @OneToMany(() => TokenEntity, (token) => token.user)
  token: TokenEntity[];

  @ApiProperty({ type: () => AppointmentEntity })
  @OneToMany(() => AppointmentEntity, (appointment) => appointment.user)
  appointment: AppointmentEntity[];

  @OneToMany(() => MedicalEntity, (report) => report.user)
  @ApiProperty({ type: () => MedicalEntity, isArray: true })
  reports: MedicalEntity[];
}
