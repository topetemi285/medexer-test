/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersModule } from './users/users.module';
import { KycModule } from './kyc/kyc.module';
import { CurrentUserMiddleware } from 'utils/middlewares/current-user.middleware';
import { MailService } from './mail/mail.service';
import { AppointmentModule } from './appointment/appointment.module';
import { MailModule } from './mail/mail.module';
import { DonationCenterModule } from './donation-center/donation-center.module';
import { dataSourceOptions } from 'db/data-source';
import { MedicalModule } from './medical/medical.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(dataSourceOptions),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule,
    KycModule,
    AppointmentModule,
    MailModule,
    DonationCenterModule,
    MedicalModule,
  ],
  controllers: [],
  providers: [MailService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CurrentUserMiddleware).forRoutes('*');
  }
}
