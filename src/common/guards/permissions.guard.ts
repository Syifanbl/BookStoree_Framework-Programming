import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import type { AuthenticatedUser } from '../../auth/jwt.strategy.js';
import { UsersService } from '../../users/users.service.js';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator.js';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';

function parsePermissionName(name: string) {
  const parts = name.split('.');

  if (parts.length < 2 || !parts[0] || !parts[1]) {
    return null;
  }

  return {
    subject: parts[0],
    action: parts[1],
  };
}

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly usersService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (isPublic) {
      return true;
    }

    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermissions?.length) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<{ user?: AuthenticatedUser }>();

    const currentUser = request.user;

    if (!currentUser?.id) {
      throw new ForbiddenException('User tidak ditemukan');
    }

    const user = await this.usersService.findUserPermissions(
      currentUser.id,
    );

    if (!user) {
      throw new ForbiddenException('Data user tidak ditemukan');
    }

    const grantedPermissions =
      user.userRoles?.flatMap((userRole) =>
        userRole.role?.rolePermissions?.flatMap((rp) =>
          rp.permission
            ? [rp.permission.description]
            : [],
        ) ?? [],
      ) ?? [];

    const hasAllPermissions = requiredPermissions.every(
      (requiredName) => {
        const required = parsePermissionName(requiredName);

        if (!required) {
          return false;
        }

        return grantedPermissions.some((grantedName) => {
          const granted = parsePermissionName(grantedName);

          if (!granted) {
            return false;
          }

          const subjectMatches =
            granted.subject === required.subject ||
            granted.subject === 'all' ||
            granted.subject === '*';

          const actionMatches =
            granted.action === required.action ||
            granted.action === 'manage' ||
            granted.action === '*';

          return subjectMatches && actionMatches;
        });
      },
    );

    if (!hasAllPermissions) {
      throw new ForbiddenException(
        'Anda tidak memiliki permission untuk melakukan aksi ini',
      );
    }

    return true;
  }
}