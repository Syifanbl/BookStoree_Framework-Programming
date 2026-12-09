
import {
  Body,
  Controller,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RequirePermissions } from '../common/decorators/permissions.decorator.js';
import { PermissionsGuard } from '../common/guards/permissions.guard.js';

import { UsersService } from './users.service.js';

@Controller('user')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // POST /user/:id/assign-role
  @Post(':id/assign-role')
  @RequirePermissions('role.manage')
  assignRole(
    @Param('id', new ParseUUIDPipe()) userId: string,
    @Body('role', new ParseUUIDPipe()) roleId: string,
  ) {
    return this.usersService.assignRole(userId, roleId);
  }
}
