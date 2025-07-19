import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { AppointmentEntity } from './entities/appointment.entity';
import { Repository } from 'typeorm';
import { UserEntity } from 'src/users/entities/user.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(AppointmentEntity)
    private readonly appointmentRepository: Repository<AppointmentEntity>,
    @InjectRepository(UserEntity)
    private readonly userService: UsersService,
  ) {}

  async createAppointment(
    createAppointmentDto: CreateAppointmentDto,
    currentuser: UserEntity,
  ) {
    const userExist = await this.userService.findOne({
      where: { id: currentuser.id },
    });
    if (!userExist) throw new NotFoundException('User not found');

    const appointment = this.appointmentRepository.create(createAppointmentDto);
    appointment.user = userExist;
    const saveAppointment = await this.appointmentRepository.save(appointment);
    return await this.appointmentRepository.findOne({
      where: { id: saveAppointment.id },
      relations: ['user'],
    });
  }

  findAll() {
    return `This action returns all appointment`;
  }

  findOne(id: number) {
    return `This action returns a #${id} appointment`;
  }

  update(id: number, updateAppointmentDto: UpdateAppointmentDto) {
    return `This action updates a #${id} appointment`;
  }

  remove(id: number) {
    return `This action removes a #${id} appointment`;
  }
}
