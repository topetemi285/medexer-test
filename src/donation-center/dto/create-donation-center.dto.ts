import { Optional } from '@nestjs/common';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { Column } from 'typeorm';
import { Roles } from 'utils/common/user-roles.enum';

export class CreateDonationCenterDto {
  @ApiProperty({
    example: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
    description: 'hospital logo',
  })
  @IsNotEmpty({ message: 'Hospital Logo cannot be empty' })
  @IsString({ message: 'Hospital Logo should be a string' })
  hospitalLogo: string;

  @ApiProperty({
    example: 'Medexer Clinic',
    description: 'Name of the Hospital',
  })
  @IsNotEmpty({ message: 'Hospital name cannot be empty' })
  @IsString({ message: 'Hospital name should be a string' })
  hospitalName: string;

  @ApiProperty({
    example: 'Short description e.g motto',
    description: 'Save lives',
  })
  @IsNotEmpty({ message: 'short description cannot be empty' })
  @IsString({ message: 'short description should be a string' })
  shortDescription: string;

  @ApiPropertyOptional({
    example: 'Long description e.g about the company',
    description: 'Long description',
  })
  @Optional()
  @IsString({ message: 'long description should be a string' })
  longDescription: string;

  @ApiProperty({
    example: 'donationCenter@example.com',
    description: 'Valid email address of the user',
  })
  @IsEmail({}, { message: 'Invalid email format' })
  centerEmail: string;

  @ApiProperty({
    example: 'StrongPassword123!',
    description: 'User password (minimum 6 characters)',
  })
  @IsNotEmpty({ message: 'Password cannot be empty' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;

  // @IsNumber({}, { message: 'Phone must be a number' })
  // phone: number;
  @ApiProperty({
    example: '+2348012345678',
    description: 'User phone number (Nigeria format preferred)',
  })
  @IsString({ message: 'Phone should be string' })
  @IsNotEmpty({ message: 'phone cannot be empty' })
  // @Matches(/^(?:\+234|0)[789][01]\d{8}$/, {
  //   message: 'Invalid Nigerian phone number (should start with 0 or +234)',
  // })
  phone: string;

  @ApiPropertyOptional({
    example: 'Bauchi Ring Road, Jos',
    description: 'User address',
  })
  @IsOptional()
  @IsString()
  address: string;

  @ApiPropertyOptional({ example: 'No. 567', description: 'Building Number' })
  @IsString()
  buildingNumber: string;

  @ApiPropertyOptional({ example: 'Lagos', description: 'User state' })
  @IsOptional()
  @IsString()
  state?: string;

  @ApiPropertyOptional({
    example: 'Jos-North',
    description: 'User Local Area',
  })
  @IsOptional()
  @IsString()
  localGovernment: string;

  @ApiPropertyOptional({
    example: 'Beside Saint Finbars, Rayfield',
    description: 'Nearest Landmark',
  })
  @IsOptional()
  @IsString()
  nearestLandmark: string;

  @ApiProperty({
    example: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
    description: 'CAC Document',
  })
  @IsString()
  cac: string;

  @ApiProperty({
    example: 'https://medexer.s3.amazonaws.com/avatars/avatar.png',
    description: 'Proof of Address',
  })
  @IsString()
  proofOfAddress: string;

  @ApiPropertyOptional({
    example: '6.5244',
    description: 'Latitude coordinate',
  })
  @IsOptional()
  @IsString()
  latitude?: string;

  @ApiPropertyOptional({
    example: '3.3792',
    description: 'Longitude coordinate',
  })
  @IsOptional()
  @IsString()
  longitude?: string;
}
