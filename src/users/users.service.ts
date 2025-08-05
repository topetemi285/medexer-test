/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { UpdateUserDto } from './dto/update-user.dto';
import { UserEntity } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Not, Repository } from 'typeorm';
import { UserSignUpDto } from './dto/user-signUpDto.dto';
import { hash, compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserSignInDto } from './dto/user-signin.dto';
import { TokenEntity } from './entities/token.entity';
import { ForgotPasswordDto } from './dto/forget-password.dto';
import { generateToken } from 'utils/otp.generator';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { MailService } from 'src/mail/mail.service';
import { Roles } from 'utils/common/user-roles.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(TokenEntity)
    private readonly otpRepository: Repository<TokenEntity>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly mailService: MailService,
  ) {}

  async signUp(userSignUpDto: UserSignUpDto) {
    try {
      console.log('[USER-SIGNUP-PROCESSING]');
      const userExist = await this.findUserByEmail(userSignUpDto.email);
      if (userExist) throw new BadRequestException('Email is no available');
      userSignUpDto.password = await hash(userSignUpDto.password, 10);
      let user = this.userRepository.create(userSignUpDto);
      user = await this.userRepository.save(user);
      delete (user as any).password;
      console.log('[USER-SIGNUP-SUCCESSFUL]');
      const html = `<p><b>Medexer is a platform the save life by donating blood</b></p>`;
      await this.mailService.sendMail(user.email, 'YOU AN HERO WELCOME', html);
      const payload = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        referralCode: user.referralCode,
        latitude: user.lastName,
        longitude: user.longitude,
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
        user,
        accessToken,
        refreshCode,
        message: 'welcome message sent',
      };
    } catch (error) {
      console.log('[USER-SIGNUP-ERROR]', error);
    }
  }

  async signIn(userSignInDto: UserSignInDto) {
    try {
      const userExist = await this.userRepository
        .createQueryBuilder('users')
        .addSelect('users.password')
        .where('users.email=:email', { email: userSignInDto.email })
        .getOne();

      if (!userExist)
        throw new BadRequestException('[ERROR :: INVALID CREDENTIALS]');

      const matchPassword = await compare(
        userSignInDto.password,
        userExist.password ?? '',
      );

      if (!matchPassword)
        throw new BadRequestException('[ERROR :: INVALID CREDENTIALS]');

      delete (userExist as any).password;

      const payload = {
        id: userExist.id,
        email: userExist.email,
        role: userExist.role.includes(Roles.USER) ? 'USER' : 'CENTER',
      };
      console.log('[USER-LOGIN - SUCCESSFUL]');

      const token = await this.jwtService.signAsync(payload, {
        expiresIn: '30d',
        secret: process.env.ACCESS_TOKEN_SECRET_KEY,
      });
      const accessToken = `${token}`;

      const refreshToken = this.jwtService.sign(
        {
          ...payload,
          scope: 'refresh',
        },
        { expiresIn: '30d' },
      );

      return { userExist, accessToken, refreshToken };
    } catch (error) {
      console.error('[USER-SIGNIN-ERROR :: ]', error);
      throw error;
    }
  }

  async getAllUserLocations() {
    return await this.userRepository.find({
      select: [
        'id',
        'firstName',
        'latitude',
        'longitude',
        'state',
        'stateArea',
      ],
      where: {
        latitude: Not(IsNull()),
        longitude: Not(IsNull()),
      },
    });
  }

  async findAll() {
    return await this.userRepository.find();
  }

  async findOne(id: any) {
    const userId = Number(id);

    console.log('✅ Raw id:', id);
    console.log('✅ Parsed userId:', userId);

    if (!id || isNaN(userId) || userId <= 0) {
      throw new BadRequestException('Invalid user ID');
    }

    const user = await this.userRepository.findOneBy({ id: userId });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return user;
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    try {
      const existingUser = await this.findUserByEmail(forgotPasswordDto.email);
      if (!existingUser) throw new NotFoundException('Email does not exist');

      const token = generateToken(4);

      await this.otpRepository.delete({
        user: existingUser,
        tokenType: 'FORGOT-PASSWORD',
      });

      const newOtp = await this.otpRepository.save({ existingUser, token });
      console.log(newOtp.token);
      console.log('[USER-FORGOT-PASSWORD-SUCCESSFUL]');
      return true;
    } catch (error) {
      console.log(`[USER-FORGOT-PASSWORD-ERROR] :: ${error}`);
    }
  }

  async verifyForgotPasswordToken(token: string) {
    try {
      console.log(`[VERIFY-OTP-TOKEN-PROCESSING]`);
      const verifyToken = await this.otpRepository.findOne({
        where: { token },
      });
      if (!verifyToken) throw new NotFoundException('Invalid OTP token');
      console.log('[VERIFY-OTP-TOKEN SUCCESS]');
      return true;
    } catch (error) {
      console.log(`[VERIFY-OTP-TOKEN-ERROR] :: ${error.message}`);
      throw error;
    }
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    try {
      console.log(`[RESET-PASSWORD] :: PROCESSING`);
      if (!resetPasswordDto.password) {
        console.error(`[RESET-PASSWORD-ERROR] :: Missing password`);
        throw new Error('Password is required');
      }
      const otpToken = await this.otpRepository.findOne({
        where: {
          token: resetPasswordDto.token,
          // expiresAt: MoreThan(new Date()),
        },
        relations: ['user'],
      });
      console.log(
        `[TOKEN-LOOKUP] ::  Received token: ${resetPasswordDto.token}`,
      );
      console.log(`[TOKEN-LOOKUP] :: Found in DB:`, otpToken);

      if (!otpToken || Object.keys(otpToken).length === 0) {
        console.error(`[RESET-PASSWORD-ERROR] :: INVALID OR EXPIRED TOKEN`);
        throw new Error('Invalid or expired token');
      }
      const user = await this.findUserByEmail(resetPasswordDto.email);

      if (user) {
        otpToken.user = user;
        user.password = await hash(resetPasswordDto.password, 10);
        await this.userRepository.save(user);
        await this.otpRepository.delete({ token: resetPasswordDto.token });
        console.log(`[RESET-PASSWORD-SUCCESS]`);
      }

      return 'SUCCESS';
    } catch (error) {
      console.log(`[RESET-PASSWORD-ERROR] :: ${error}`);
      throw new Error(error);
    }
  }
  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  async findUserByEmail(email: string) {
    return await this.userRepository.findOneBy({ email });
  }
}

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
//   .eyJpZCI6IjMiLCJlbWFpbCI6ImRvbm9yMUBnbWFpbC5jb20iLCJyb2xlIjoiVVNFUiIsImlhdCI6MTc1Mzk3Mjg0MiwiZXhwIjoxNzU2NTY0ODQyfQ
//   .pkvr5TpWP0nQxxgXtf6XJV57pcFHNZq0oFvDdBT1z28;
