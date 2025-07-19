import { ApiProperty } from '@nestjs/swagger';
import { UserEntity } from 'src/users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  BloodGroup,
  DonorIdentificationType,
  Genotype,
} from 'utils/common/user-roles.enum';

@Entity('kyc')
export class KycEntity {
  @PrimaryGeneratedColumn()
  @ApiProperty({ description: 'Unique identifier for the KYC record' })
  id: number;

  @Column({ default: null, nullable: true })
  @ApiProperty({
    required: false,
    description: 'Date of last donation (ISO string)',
  })
  lastDonationDate: string;

  @Column({ default: false, nullable: true })
  @ApiProperty({ description: 'Whether the user is currently in recovery' })
  inRecovery: boolean;

  @Column({
    type: 'enum',
    enum: BloodGroup,
    array: true,
    default: [BloodGroup.ABNegative],
  })
  @ApiProperty({
    enum: BloodGroup,
    isArray: true,
    description: 'Blood group(s) of the donor',
    default: [BloodGroup.ABNegative],
  })
  bloodGroup: BloodGroup[];

  @ApiProperty({
    enum: Genotype,
    isArray: true,
    description: 'Genotype(s) of the donor',
    default: [Genotype.AA],
  })
  @Column({
    type: 'enum',
    enum: Genotype,
    array: true,
    default: [Genotype.AA],
  })
  genotype: Genotype[];

  @ApiProperty({
    description: 'Whether the user has tattoos',
  })
  @Column({ default: false, nullable: true })
  hasTattoos: boolean;

  @ApiProperty({
    description: 'Whether the compliance document has been uploaded',
  })
  @Column({ default: false, nullable: true })
  isComplianceUploaded: boolean;

  @ApiProperty({
    enum: DonorIdentificationType,
    isArray: true,
    description: 'Type(s) of identification document provided',
    default: [DonorIdentificationType.VOTER_CARD],
  })
  @Column({
    type: 'enum',
    enum: DonorIdentificationType,
    array: true,
    default: [DonorIdentificationType.VOTER_CARD],
  })
  documentType: DonorIdentificationType[];

  @ApiProperty({ description: 'The identification document number' })
  @Column()
  documentNumber: string;

  @ApiProperty({
    enum: ['pending', 'approved', 'rejected'],
    description: 'KYC status',
    default: 'pending',
  })
  @Column({ default: 'pending' })
  status: 'pending' | 'approved' | 'rejected';

  @ApiProperty({ description: 'Date the record was created' })
  @CreateDateColumn({ nullable: true })
  createdAt: Date;

  @ApiProperty({ description: 'Date the record was last updated' })
  @UpdateDateColumn({ nullable: true })
  updatedAt: Date;

  @OneToOne(() => UserEntity, (user) => user.kyc, {
    onDelete: 'CASCADE',
  })
  @ApiProperty({ type: () => UserEntity, description: 'Related user entity' })
  @JoinColumn()
  user: UserEntity;
}
