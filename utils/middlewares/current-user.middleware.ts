/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-namespace */
import { UserEntity } from 'src/users/entities/user.entity';
import { NextFunction, Request } from 'express';
import { Injectable, NestMiddleware } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { isArray } from 'class-validator';
import { verify } from 'jsonwebtoken';
import { DonationCenterEntity } from 'src/donation-center/entities/donation-center.entity';
import { DonationCenterService } from 'src/donation-center/donation-center.service';

declare global {
  namespace Express {
    interface Request {
      currentUser?: UserEntity | DonationCenterEntity | null | undefined;
    }
  }
}

@Injectable()
export class CurrentUserMiddleware implements NestMiddleware {
  constructor(
    private readonly userService: UsersService,
    private readonly donationCenterService: DonationCenterService,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (
      !authHeader ||
      isArray(authHeader) ||
      !authHeader.startsWith('Bearer ')
    ) {
      req.currentUser = null;
      return next();
    }

    try {
      const token = authHeader.split(' ')[1];

      const decoded = verify(
        token,
        process.env.ACCESS_TOKEN_SECRET_KEY ?? '',
      ) as JWTPayload;

      const { id, role } = decoded;

      if (!id || isNaN(Number(id))) {
        console.log('[INVALID OR MISSING ID FROM TOKEN]');
        req.currentUser = null;
        return next();
      }

      if (role === 'USER') {
        req.currentUser = await this.userService.findOne(Number(id));
      } else if (role === 'CENTER') {
        req.currentUser = await this.donationCenterService.findOne(Number(id));
      } else {
        req.currentUser = null;
      }
      // const currentUser = await this.userService.findOne(Number(id));
      // req.currentUser = currentUser;

      console.log('[CURRENT USER OR ADMIN OR CENTER :: ]', req.currentUser);
    } catch (error) {
      console.log('[ERROR VERIFYING TOKEN OR FINDING USER:: ]', error);
      req.currentUser = null;
    }

    return next();
  }
}
interface JWTPayload {
  id: string | number;
  role: 'USER' | 'CENTER';
}
