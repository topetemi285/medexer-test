import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsEmail, MinLength } from 'class-validator';

export class SignInDonationCenterDto {
  @ApiProperty({
    example: 'medexerMemdicals@example.com',
    description: 'Valid Email address of the Donation Center',
  })
  @IsNotEmpty({ message: 'Email can not be empty ' })
  @IsEmail({}, { message: 'Please provide a valid email.' })
  centerEmail: string;

  @IsNotEmpty({ message: 'Password cannot be empty' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  @IsNotEmpty({ message: 'Password cannot be empty' })
  @MinLength(5, { message: 'Password should have a minimum character of 5' })
  password: string;
}
