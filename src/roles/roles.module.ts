
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RolesService } from './roles.service.js';
import {
  RolesController,
  RoleAssignmentController,
} from './roles.controller.js';

import { Role } from './entities/role.entity.js';
import { RolePermission } from './entities/role-permission.entity.js';

import { UserRole } from '../users/entities/user-role.entity.js';
import { User } from '../users/entities/user.entity.js';
import { Permission } from '../permissions/entities/permission.entity.js';

import { UsersModule } from '../users/users.module.js';
import { PermissionsModule } from '../permissions/permissions.module.js';

@Module({
  imports: [
    UsersModule,
    PermissionsModule,
    TypeOrmModule.forFeature([
      Role,
      RolePermission,
      UserRole,
      User,
      Permission,
    ]),
  ],
  providers: [RolesService],
  controllers: [
    RolesController,
    RoleAssignmentController,
  ],
  exports: [RolesService],
})
export class RolesModule {}
