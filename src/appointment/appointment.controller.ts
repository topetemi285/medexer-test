/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AppointmentEntity } from './entities/appointment.entity';
import { CurrentUser } from 'utils/decorators/current-user.decorator';
import { UserEntity } from 'src/users/entities/user.entity';
import { AuthenticationGuard } from 'utils/guards/authentication.guards';
import { DonationCenterEntity } from 'src/donation-center/entities/donation-center.entity';
import { AcceptAppointmentDto } from './dto/accept-appointment.dto';

@ApiTags('appointment')
@ApiBearerAuth('access-token')
@Controller('appointment')
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @UseGuards(AuthenticationGuard)
  @Post('create-appointment')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create an appointment' })
  @ApiCreatedResponse({
    description: 'Appointment was created successfully',
    type: AppointmentEntity,
  })
  createAppointment(
    @Body() createAppointmentDto: CreateAppointmentDto,
    @CurrentUser() currentuser: UserEntity,
  ) {
    return this.appointmentService.createAppointment(
      createAppointmentDto,
      currentuser,
    );
  }

  @UseGuards(AuthenticationGuard)
  @Patch('accept-appointment/accept')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Accept an appointment' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Appointment accepted successfully',
    type: AppointmentEntity,
  })
  acceptAppointment(
    @Body() acceptDto: AcceptAppointmentDto,
    @CurrentUser() center: DonationCenterEntity,
  ) {
    return this.appointmentService.acceptAppointment(
      acceptDto.appointmentId,
      center.id,
    );
  }
  @Get()
  findAll() {
    return this.appointmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.appointmentService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
  ) {
    return this.appointmentService.update(+id, updateAppointmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.appointmentService.remove(+id);
  }
}
