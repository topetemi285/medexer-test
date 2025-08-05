import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class AcceptAppointmentDto {
  @ApiProperty({ description: 'ID of the appointment to accept' })
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  appointmentId: number;
}
