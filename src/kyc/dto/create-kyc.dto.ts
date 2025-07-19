/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateKycDto {
  @ApiProperty({ example: '12345', description: '05-06-2022' })
  @IsNotEmpty()
  @IsString()
  lastDonationDate: string;

  @ApiProperty({ example: '12345', description: 'Document number' })
  @IsNotEmpty()
  @IsString()
  documentNumber: string;
}
