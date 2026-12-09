
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PermissionsService } from './permissions.service.js';
import { PermissionsController } from './permissions.controller.js';

import { Permission } from './entities/permission.entity.js';
import { RolePermission } from './entities/role-permission.entity.js';

import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [
    UsersModule,

    TypeOrmModule.forFeature([
      Permission,
      RolePermission,
    ]),
  ],
  providers: [PermissionsService],
  controllers: [PermissionsController],
  exports: [PermissionsService, TypeOrmModule],
})
export class PermissionsModule {}
