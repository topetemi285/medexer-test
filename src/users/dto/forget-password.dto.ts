import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class ForgotPasswordDto {
  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Valid email address of the user',
  })
  @IsNotEmpty({ message: 'Email cannot be empty' })
  @IsString({ message: 'Email should be a string' })
  @Transform(({ value }: { value: string }) => value.toLowerCase())
  email: string;

  token?: string;
}
