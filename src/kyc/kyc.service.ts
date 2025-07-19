import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateKycDto } from './dto/create-kyc.dto';
import { UpdateKycDto } from './dto/update-kyc.dto';
import { UserEntity } from 'src/users/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { KycEntity } from './entities/kyc.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class KycService {
  constructor(
    @InjectRepository(KycEntity)
    private readonly kycRepository: Repository<KycEntity>,
    @InjectRepository(UserEntity)
    private readonly userService: UsersService,
  ) {}
  async create(createKycDto: CreateKycDto, currentUser: UserEntity) {
    const user = await this.userService.findOne({
      where: { id: currentUser.id },
    });
    if (!user) throw new NotFoundException('User not found');

    const kyc = this.kycRepository.create(createKycDto);
    kyc.user = user;
    const savedKycInfo = await this.kycRepository.save(kyc);

    return await this.kycRepository.findOne({
      where: { id: savedKycInfo.id },
      relations: ['user'],
    });
  }

  findAll() {
    return `This action returns all kyc`;
  }

  findOne(id: number) {
    return `This action returns a #${id} kyc`;
  }

  update(id: number, updateKycDto: UpdateKycDto) {
    return `This action updates a #${id} kyc`;
  }

  remove(id: number) {
    return `This action removes a #${id} kyc`;
  }
}
