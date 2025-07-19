/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
// import { CreateKycDto } from 'src/kyc/dto/create-kyc.dto';

export class UserSignUpDto {
  @ApiProperty({ example: 'John', description: 'First name of the user' })
  @IsNotEmpty({ message: 'First name cannot be empty' })
  @IsString({ message: 'First name should be a string' })
  firstName: string;

  @ApiProperty({ example: 'Doe', description: 'Last name of the user' })
  @IsNotEmpty({ message: 'Last name cannot be empty' })
  @IsString({ message: 'Last name should be a string' })
  lastName: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Valid email address of the user',
  })
  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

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

  @ApiPropertyOptional({ example: 'ABC123', description: 'Referral code' })
  @IsOptional()
  @IsString()
  referralCode?: string;

  @ApiPropertyOptional({ example: 'Lagos', description: 'User state' })
  @IsOptional()
  @IsString()
  state?: string;

  @ApiPropertyOptional({
    example: 'Ikeja',
    description: 'User area within state',
  })
  @IsOptional()
  @IsString()
  stateArea?: string;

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
  // @IsOptional()
  // kyc: CreateKycDto;
}
