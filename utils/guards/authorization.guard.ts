/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  CanActivate,
  ExecutionContext,
  mixin,
  UnauthorizedException,
} from '@nestjs/common';

// export const AuthorizationGuard = (alledRoles: string[]) => {
//   class RoleGuardMixin implements CanActivate {
//     canActivate(context: ExecutionContext): boolean {
//       const request = context.switchToHttp().getRequest();
//       const result = request?.currentUser?.roles
//         .map((role: string) => alledRoles.includes(role))
//         .find((value: boolean) => value === true);
//       if (result) return true;

//       throw new UnauthorizedException('Sorry, You are not authorized');
//     }
//   }
//   const guard = mixin(RoleGuardMixin);
//   return guard;
// };

export const AuthorizationGuard = (allowedRoles: string[]) => {
  class RoleGuardMixin implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
      const request = context.switchToHttp().getRequest();
      const user = request.currentUser;

      // Check if user exists and has a role
      if (!user || !('role' in user)) {
        throw new UnauthorizedException('No role found for user');
      }

      const userRole = user.role; // Type-guard workaround
      if (allowedRoles.includes(userRole)) return true;

      throw new UnauthorizedException('Sorry, you are not authorized');
    }
  }

  return mixin(RoleGuardMixin);
};
