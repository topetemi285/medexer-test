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

export const AuthorizationGuard = (alledRoles: string[]) => {
  class RoleGuardMixin implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
      const request = context.switchToHttp().getRequest();
      const result = request?.currentUser?.roles
        .map((role: string) => alledRoles.includes(role))
        .find((value: boolean) => value === true);
      if (result) return true;

      throw new UnauthorizedException('Sorry, You are not authorized');
    }
  }
  const guard = mixin(RoleGuardMixin);
  return guard;
};
