import { forwardRef, Module } from '@nestjs/common';
import { DonationCenterService } from './donation-center.service';
import { DonationCenterController } from './donation-center.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DonationCenterEntity } from './entities/donation-center.entity';
import { MailService } from 'src/mail/mail.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailModule } from 'src/mail/mail.module';
import { UsersModule } from 'src/users/users.module';
import { AppointmentModule } from 'src/appointment/appointment.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([DonationCenterEntity]),
    forwardRef(() => UsersModule),
    forwardRef(() => AppointmentModule),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('ACCESS_TOKEN_SECRET_KEY'),
        signOptions: {
          expiresIn: '10d',
        },
      }),
    }),
    MailModule,
  ],
  controllers: [DonationCenterController],
  providers: [DonationCenterService, MailService],
  exports: [DonationCenterService],
})
export class DonationCenterModule {}
