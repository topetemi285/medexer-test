import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TokenEntity } from './entities/token.entity';
import { MailModule } from 'src/mail/mail.module';
import { DonationCenterModule } from 'src/donation-center/donation-center.module';
import { MedicalModule } from 'src/medical/medical.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, TokenEntity]),
    forwardRef(() => DonationCenterModule),
    forwardRef(() => MedicalModule),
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
  controllers: [UsersController],
  providers: [UsersService],
  exports: [JwtModule, UsersService, TypeOrmModule],
})
export class UsersModule {}
