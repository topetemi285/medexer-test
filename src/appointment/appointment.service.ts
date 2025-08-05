import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { AppointmentEntity } from './entities/appointment.entity';
import { Repository } from 'typeorm';
import { UserEntity } from 'src/users/entities/user.entity';
import { UsersService } from 'src/users/users.service';
import { MailService } from 'src/mail/mail.service';
import { DonationCenterEntity } from 'src/donation-center/entities/donation-center.entity';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(AppointmentEntity)
    private readonly appointmentRepository: Repository<AppointmentEntity>,
    @InjectRepository(UserEntity)
    private readonly userService: UsersService,
    @InjectRepository(DonationCenterEntity)
    private readonly donationCenterRepository: Repository<DonationCenterEntity>,
    private readonly mailService: MailService,
  ) {}

  async createAppointment(
    createAppointmentDto: CreateAppointmentDto,
    currentuser: UserEntity,
  ) {
    const userExist = await this.userService.findOne({
      where: { id: currentuser.id },
    });
    if (!userExist) throw new NotFoundException('User not found');

    const center = await this.donationCenterRepository.findOne({
      where: { id: createAppointmentDto.centerId },
    });
    if (!center) throw new NotFoundException('Donation center not found');

    const appointment = this.appointmentRepository.create(
      // createAppointmentDto
      {
        hospitalName: createAppointmentDto.hospitalName,
        address: createAppointmentDto.address,
        appointmentDate: new Date(createAppointmentDto.appointmentDate),
        appointmentTime: new Date(createAppointmentDto.appointmentTime),
        user: userExist,
        center: center,
      },
    );
    // appointment.user = userExist;
    const saveAppointment = await this.appointmentRepository.save(appointment);
    return await this.appointmentRepository.findOne({
      where: { id: saveAppointment.id },
      relations: ['user', 'center'],
    });
  }

  async findAll() {
    return await this.appointmentRepository.find();
  }

  async getAppointmentByDonationCenter(currentUser: DonationCenterEntity) {
    return this.appointmentRepository.find({
      where: { center: { id: currentUser.id } },
      relations: ['user', 'center'],
    });
  }

  async acceptAppointment(appointmentId: number, centerId: number) {
    const appointment = await this.appointmentRepository.findOne({
      where: { id: appointmentId },
      relations: ['user', 'center'],
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    if (appointment.center.id !== centerId) {
      throw new NotFoundException(
        'You do not have permission to accept this appointment',
      );
    }

    appointment.status = 'ACCEPTED';
    // const html = `<p><b>Medexer is a platform that save life by donating blood</b></p>`;
    // await this.mailService.sendMail(
    //   appointment.user.email,
    //   'YOUR APPOINTMENT HAS BEEN ACCEPTED',
    //   html,
    // );

    return await this.appointmentRepository.save(appointment);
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
