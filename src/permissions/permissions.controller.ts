
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RequirePermissions } from '../common/decorators/permissions.decorator.js';
import { PermissionsGuard } from '../common/guards/permissions.guard.js';

import { CreatePermissionDto } from './dto/create-permission.dto.js';
import { UpdatePermissionDto } from './dto/update-permission.dto.js';
import { PermissionsService } from './permissions.service.js';

@Controller('permissions')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class PermissionsController {
  constructor(
    private readonly permissionsService: PermissionsService,
  ) {}

  // GET /permissions
  @Get()
  @RequirePermissions('permission.read')
  findAll() {
    return this.permissionsService.findAll();
  }

  // GET /permissions/:id
  @Get(':id')
  @RequirePermissions('permission.read')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.permissionsService.findById(id);
  }

  // POST /permissions
  @Post()
  @RequirePermissions('permission.create')
  create(@Body() permission: CreatePermissionDto) {
    return this.permissionsService.create(permission);
  }

  // PUT /permissions/:id
  @Put(':id')
  @RequirePermissions('permission.update')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() permission: UpdatePermissionDto,
  ) {
    return this.permissionsService.update(id, permission);
  }

  // PATCH /permissions/:id
  @Patch(':id')
  @RequirePermissions('permission.update')
  patch(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() permission: UpdatePermissionDto,
  ) {
    return this.permissionsService.update(id, permission);
  }

  // DELETE /permissions/:id
  @Delete(':id')
  @RequirePermissions('permission.delete')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.permissionsService.remove(id);
  }
}
