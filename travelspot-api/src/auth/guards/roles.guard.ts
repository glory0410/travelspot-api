import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { UserRole } from '../../common/user-role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!roles || roles.length === 0) return true;
    const { user } = context.switchToHttp().getRequest();
    if (user && roles.includes(user.userRole)) return true;
    const names = { [UserRole.ADMIN]: 'administrators', [UserRole.TOURIST]: 'tourists' };
    const label = roles.map((r) => names[r]).join(' or ');
    throw new ForbiddenException({
      message: 'Access denied.',
      errors: [`Only ${label} can access this resource.`],
    });
  }
}
