/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDonationCenterDto } from './dto/create-donation-center.dto';
import { UpdateDonationCenterDto } from './dto/update-donation-center.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DonationCenterEntity } from './entities/donation-center.entity';
import { IsNull, Not, Repository } from 'typeorm';
import { hash, compare } from 'bcrypt';
import { MailService } from 'src/mail/mail.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { SignInDonationCenterDto } from './dto/signin-donation-center.dto';
import { Roles } from 'utils/common/user-roles.enum';

@Injectable()
export class DonationCenterService {
  constructor(
    @InjectRepository(DonationCenterEntity)
    private readonly donationCenterRepository: Repository<DonationCenterEntity>,
    private readonly mailService: MailService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async signup(createDonationCenterDto: CreateDonationCenterDto) {
    try {
      console.log('[CENTER DONATION - SIGNUP-PROCESSING]');
      const centerExist = await this.findDonationCenterByEmail(
        createDonationCenterDto.centerEmail,
      );

      if (centerExist)
        throw new BadRequestException('Center Email is not available');
      createDonationCenterDto.password = await hash(
        createDonationCenterDto.password,
        10,
      );
      let center = this.donationCenterRepository.create(
        createDonationCenterDto,
      );
      center = await this.donationCenterRepository.save(center);
      delete (center as any).password;
      console.log('[DONATION-CENTER-CREATED-SUCCESSFUL]');
      const html = `<p><b>Medexer is a platform that save life by donating blood</b></p>`;
      await this.mailService.sendMail(
        center.centerEmail,
        'WELCOME TO CONTRIBUTING BLOOD DONATION PROCESSING ',
        html,
      );
      const payload = {
        id: center.id,
        hospitalName: center.hospitalName,
        hospitalLogo: center.hospitalLogo,
        centerEmail: center.centerEmail,
        phone: center.phone,
        address: center.address,
        buildingNumber: center.buildingNumber,
        state: center.state,
        localGovernment: center.localGovernment,
        nearestLandmark: center.nearestLandmark,
        shortDescription: center.shortDescription,
        longDescription: center.longDescription,
        cac: center.cac,
        proofOfAddress: center.proofOfAddress,
        latitude: center.latitude,
        longitude: center.longitude,
      };
      const accessToken = this.jwtService.sign(payload, {
        secret: this.configService.get<string>('ACCESS_TOKEN_SECRET_KEY'),
        expiresIn: '10d',
      });
      const refreshCode = this.jwtService.sign(
        {
          ...payload,
          scope: 'refreshToken',
        },
        {
          expiresIn: '10d',
        },
      );
      return {
        center,
        accessToken,
        refreshCode,
        message: 'welcome message sent',
      };
    } catch (error) {
      console.log('[USER-SIGNUP-ERROR]', error);
    }
  }

  async signIn(signInDonationCenterDto: SignInDonationCenterDto) {
    try {
      const existingCenter = await this.donationCenterRepository
        .createQueryBuilder('center')
        .addSelect('center.password')
        .where('center.centerEmail=:centerEmail', {
          centerEmail: signInDonationCenterDto.centerEmail,
          // email: signInDonationCenterDto.centerEmail,
        })
        .getOne();

      if (!existingCenter)
        throw new BadRequestException('[ERROR :: INVALID CREDENTIALS]');

      const matchPassword = await compare(
        signInDonationCenterDto.password,
        existingCenter.password ?? '',
      );

      if (!matchPassword)
        throw new BadRequestException('[ERROR :: INVALID CREDENTIALS]');
      delete (existingCenter as any).password;
      const payload = {
        id: existingCenter.id,
        email: existingCenter.centerEmail,
        role: existingCenter.role.includes(Roles.CENTER) ? 'CENTER' : 'USER',
        // role.includes(Roles.USER) ? 'USER' : 'CENTER',
      };
      console.log('DONATION-CENTER-LOGIN - SUCCESSFUL');

      const token = await this.jwtService.signAsync(payload, {
        expiresIn: '30d',
        secret: process.env.ACCESS_TOKEN_SECRET_KEY,
      });
      const accessToken = `Bearer ${token}`;

      const refreshToken = this.jwtService.sign(
        {
          ...payload,
          scope: 'refresh',
        },
        { expiresIn: '30d' },
      );

      return { existingCenter, accessToken, refreshToken };
    } catch (error) {
      console.error('[USER-SIGNIN-ERROR :: ]', error);
      throw error;
    }
  }

  async findAllDonationCenterLocation() {
    return await this.donationCenterRepository.find({
      select: [
        'hospitalName',
        'address',
        'hospitalLogo',
        'latitude',
        'longitude',
      ],
      where: {
        latitude: Not(IsNull()),
        longitude: Not(IsNull()),
      },
    });
  }

  async findOne(id: any) {
    const donationCenterId = Number(id);

    console.log('✅ Raw id:', id);
    console.log('✅ Parsed userId:', donationCenterId);

    if (!id || isNaN(donationCenterId) || donationCenterId <= 0) {
      throw new BadRequestException('Invalid user ID');
    }

    const center = await this.donationCenterRepository.findOneBy({
      id: donationCenterId,
    });

    if (!center) {
      throw new NotFoundException(`User with ID ${donationCenterId} not found`);
    }

    return center;
  }

  update(id: number, updateDonationCenterDto: UpdateDonationCenterDto) {
    return `This action updates a #${id} donationCenter`;
  }

  remove(id: number) {
    return `This action removes a #${id} donationCenter`;
  }

  async findDonationCenterByEmail(centerEmail: string) {
    return await this.donationCenterRepository.findOneBy({ centerEmail });
  }
}
