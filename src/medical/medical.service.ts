import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMedicalDto } from './dto/create-medical.dto';
import { UpdateMedicalDto } from './dto/update-medical.dto';
import { UserEntity } from 'src/users/entities/user.entity';
import { read } from 'fs';
import { Repository } from 'typeorm';

import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from 'src/users/users.service';
import { AppointmentEntity } from 'src/appointment/entities/appointment.entity';
import { AppointmentService } from 'src/appointment/appointment.service';
import { MedicalEntity } from './entities/medical.entity';

@Injectable()
export class MedicalService {
  constructor(
    @InjectRepository(MedicalEntity)
    private readonly medicalRepository: Repository<MedicalEntity>,
    @InjectRepository(UserEntity)
    private readonly userService: UsersService,
    @InjectRepository(AppointmentEntity)
    private readonly appointmentServices: AppointmentService,
  ) {}

  async create(createMedicalDto: CreateMedicalDto) {
    const user = await this.userService.findOne({
      where: { id: createMedicalDto.userId },
    });
    if (!user) throw new NotFoundException('User not found');

    const appointment = this.appointmentServices.findOne(
      createMedicalDto.appointmentId,
    );
    if (!appointment) throw new NotFoundException('Appointment not found');

    // const medical = this.medicalRepository.create({
    //   summary: createMedicalDto.summary,
    //   content: createMedicalDto.content,
    //   user,
    //   appointment,
    // });
    const medecalReport = this.medicalRepository.create({
      summary: createMedicalDto.summary,
      content: createMedicalDto.content,
      user,
    });

    return await this.medicalRepository.save(medecalReport);
  }

  findAll() {
    return `This action returns all medical`;
  }

  findOne(id: number) {
    return `This action returns a #${id} medical`;
  }

  update(id: number, updateMedicalDto: UpdateMedicalDto) {
    return `This action updates a #${id} medical`;
  }

  remove(id: number) {
    return `This action removes a #${id} medical`;
  }
}
