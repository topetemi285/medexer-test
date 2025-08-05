import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsDateString } from 'class-validator';

export class CreateAppointmentDto {
  @ApiProperty({
    example: 'Ultima Clinic',
    description: 'Name of the hospital',
  })
  @IsString()
  @IsNotEmpty()
  hospitalName: string;

  @ApiProperty({
    example: 'Bauchi Ring Road, Jos',
    description: 'Address of the hospital',
  })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({
    example: '2025-07-20T00:00:00.000Z',
    description: 'Date of the appointment',
  })
  @IsDateString()
  appointmentDate: string;

  @ApiProperty({
    example: '2025-07-20T10:30:00.000Z',
    description: 'Time of the appointment',
  })
  @IsDateString()
  appointmentTime: string;

  @ApiProperty({
    example: '1',
    description: 'Unique number',
  })
  @IsNotEmpty()
  centerId: number;
}
