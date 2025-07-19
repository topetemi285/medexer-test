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
  ApiTags,
} from '@nestjs/swagger';
import { AppointmentEntity } from './entities/appointment.entity';
import { CurrentUser } from 'utils/decorators/current-user.decorator';
import { UserEntity } from 'src/users/entities/user.entity';
import { AuthenticationGuard } from 'utils/guards/authentication.guards';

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
