import { forwardRef, Module } from '@nestjs/common';
import { MedicalService } from './medical.service';
import { MedicalController } from './medical.controller';
import { MedicalEntity } from './entities/medical.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from 'src/users/entities/user.entity';
import { AppointmentEntity } from 'src/appointment/entities/appointment.entity';
import { UsersModule } from 'src/users/users.module';
import { AppointmentModule } from 'src/appointment/appointment.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([MedicalEntity, UserEntity, AppointmentEntity]),
    forwardRef(() => UsersModule),
    forwardRef(() => AppointmentModule),
  ],
  controllers: [MedicalController],
  providers: [MedicalService],
  exports: [MedicalService, TypeOrmModule],
})
export class MedicalModule {}
