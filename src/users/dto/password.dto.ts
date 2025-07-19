import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class PasswordDto {
  @ApiProperty({
    example: 'newStrongPassword123!',

    description: 'New password',
  })
  @IsString()
  newPassword: string;
}
