import { forwardRef, Module } from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { AppointmentController } from './appointment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentEntity } from './entities/appointment.entity';
import { UsersModule } from 'src/users/users.module';
import { DonationCenterModule } from 'src/donation-center/donation-center.module';
import { DonationCenterEntity } from 'src/donation-center/entities/donation-center.entity';
import { MailModule } from 'src/mail/mail.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([AppointmentEntity, DonationCenterEntity]),
    forwardRef(() => UsersModule),
    forwardRef(() => DonationCenterModule),
    MailModule,
  ],
  controllers: [AppointmentController],
  providers: [AppointmentService],
  exports: [AppointmentService],
})
export class AppointmentModule {}
