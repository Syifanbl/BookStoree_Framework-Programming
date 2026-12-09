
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

import { AssignPermissionDto } from './dto/assign-permission.dto.js';
import { CreateRoleDto } from './dto/create-role.dto.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';
import { RolesService } from './roles.service.js';

/**
 * CRUD Role dan pengelolaan relasi User serta Permission.
 */

// ==========================================
// CONTROLLER CRUD ROLES
// ==========================================

@Controller('roles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions('role.manage')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  // GET /roles
  @Get()
  findAll() {
    return this.rolesService.findAll();
  }

  // GET /roles/:id
  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.rolesService.findById(id);
  }

  // POST /roles
  @Post()
  create(@Body() role: CreateRoleDto) {
    return this.rolesService.create(role);
  }

  // PUT /roles/:id
  @Put(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() role: UpdateRoleDto,
  ) {
    return this.rolesService.update(id, role);
  }

  // PATCH /roles/:id
  @Patch(':id')
  patch(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() role: UpdateRoleDto,
  ) {
    return this.rolesService.update(id, role);
  }

  // DELETE /roles/:id
  @Delete(':id')
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.rolesService.remove(id);
  }

  // GET /roles/:id/users
  @Get(':id/users')
  getUsers(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.rolesService.getUsers(id);
  }

  // POST /roles/:id/users/:userId
  @Post(':id/users/:userId')
  assignUser(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Param('userId', new ParseUUIDPipe()) userId: string,
  ) {
    return this.rolesService.assignUser(id, userId);
  }

  // DELETE /roles/:id/users/:userId
  @Delete(':id/users/:userId')
  removeUser(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Param('userId', new ParseUUIDPipe()) userId: string,
  ) {
    return this.rolesService.removeUser(id, userId);
  }

  // GET /roles/:id/permissions
  @Get(':id/permissions')
  getPermissions(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.rolesService.getPermissions(id);
  }

  // POST /roles/:id/permissions
  @Post(':id/permissions')
  assignPermissionByBody(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: AssignPermissionDto,
  ) {
    return this.rolesService.assignPermission(id, dto.permissionId);
  }

  // POST /roles/:id/permissions/:permissionId
  @Post(':id/permissions/:permissionId')
  assignPermission(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Param('permissionId', new ParseUUIDPipe()) permissionId: string,
  ) {
    return this.rolesService.assignPermission(id, permissionId);
  }

  // DELETE /roles/:id/permissions/:permissionId
  @Delete(':id/permissions/:permissionId')
  removePermission(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Param('permissionId', new ParseUUIDPipe()) permissionId: string,
  ) {
    return this.rolesService.removePermission(id, permissionId);
  }
}

// ==========================================
// CONTROLLER ASSIGN PERMISSION SESUAI TUGAS
// ==========================================

@Controller('role')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions('role.manage')
export class RoleAssignmentController {
  constructor(private readonly rolesService: RolesService) {}

  // POST /role/:id/assign-permission
  @Post(':id/assign-permission')
  assignPermission(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body('permission', new ParseUUIDPipe()) permissionId: string,
  ) {
    return this.rolesService.assignPermission(id, permissionId);
  }
}
