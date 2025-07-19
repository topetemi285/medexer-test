/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersModule } from './users/users.module';
import { dataSourceOptions } from 'db/data-source';
import { KycModule } from './kyc/kyc.module';
import { CurrentUserMiddleware } from 'utils/middlewares/current-user.middleware';
import { ExampleController } from './example/example.controller';
import { ExampleModule } from './example/example.module';
// import { ExampleController } from './example/example.controller';
import { MailService } from './mail/mail.service';
import { AppointmentModule } from './appointment/appointment.module';
import { MailModule } from './mail/mail.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(dataSourceOptions),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule,
    KycModule,
    ExampleModule,
    AppointmentModule,
    MailModule,
  ],
  controllers: [ExampleController],
  providers: [MailService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CurrentUserMiddleware).forRoutes('*');
  }
}
