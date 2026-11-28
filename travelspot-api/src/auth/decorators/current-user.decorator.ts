import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserRole } from '../../common/user-role.enum';

export interface AuthUser {
  userId: number;
  email: string;
  userRole: UserRole;
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser => ctx.switchToHttp().getRequest().user,
);
