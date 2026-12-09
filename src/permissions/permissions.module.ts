
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersModule } from '../users/users.module.js';

import { Permission } from './entities/permission.entity.js';
import { PermissionsController } from './permissions.controller.js';
import { PermissionsService } from './permissions.service.js';
import { PermissionsGuard } from '../common/guards/permissions.guard.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Permission]),
    UsersModule,
  ],
  controllers: [PermissionsController],
  providers: [
    PermissionsService,
    PermissionsGuard,
  ],
  exports: [PermissionsService],
})
export class PermissionsModule {}
