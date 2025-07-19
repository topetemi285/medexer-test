/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-namespace */
import { UserEntity } from 'src/users/entities/user.entity';
import { NextFunction, Request } from 'express';
import { Injectable, NestMiddleware } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { isArray } from 'class-validator';
import { verify } from 'jsonwebtoken';

declare global {
  namespace Express {
    interface Request {
      currentUser?: UserEntity | null | undefined;
    }
  }
}

@Injectable()
export class CurrentUserMiddleware implements NestMiddleware {
  constructor(private readonly userService: UsersService) {}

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

      const id = decoded?.id;

      if (!id || isNaN(Number(id))) {
        console.log('[INVALID OR MISSING ID FROM TOKEN]');
        req.currentUser = null;
        return next();
      }

      const currentUser = await this.userService.findOne(Number(id));
      req.currentUser = currentUser;

      console.log('[Current User set :: ]', currentUser);
    } catch (error) {
      console.log('[ERROR VERIFYING TOKEN OR FINDING USER:: ]', error);
      req.currentUser = null;
    }

    return next();
  }
}
interface JWTPayload {
  id: string | number;
}

// import { Injectable, NestMiddleware } from '@nestjs/common';
// import { Request, Response, NextFunction } from 'express';

// @Injectable()
// export class CurrentUserMiddleware implements NestMiddleware {
//   use(req: Request, res: Response, next: NextFunction) {
//     console.log(req);
//     next();
//   }
// }
