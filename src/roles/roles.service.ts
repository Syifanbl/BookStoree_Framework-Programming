
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../users/entities/user.entity.js';
import { UserRole } from '../users/entities/user-role.entity.js';
import { Permission } from '../permissions/entities/permission.entity.js';

import { RolePermission } from './entities/role-permission.entity.js';
import { Role } from './entities/role.entity.js';

import { CreateRoleDto } from './dto/create-role.dto.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,

    @InjectRepository(UserRole)
    private readonly userRoleRepository: Repository<UserRole>,

    @InjectRepository(RolePermission)
    private readonly rolePermissionRepository: Repository<RolePermission>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {}

  // Menampilkan seluruh role
  async findAll(): Promise<Role[]> {
    return this.roleRepository.find({
      order: {
        created_at: 'DESC',
      },
    });
  }

  // Mencari role berdasarkan ID
  async findById(id: string): Promise<Role> {
    const role = await this.roleRepository.findOne({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException(`Role ${id} tidak ditemukan`);
    }

    return role;
  }

  // Membuat role baru
  async create(dto: CreateRoleDto): Promise<Role> {
    const description = dto.description ?? dto.name;

    const existingRole = await this.roleRepository.findOne({
      where: {
        description: description,
      },
      withDeleted: true,
    });

    if (existingRole) {
      throw new ConflictException(
        `Role dengan description ${description} sudah ada`,
      );
    }

    const role = this.roleRepository.create({
      description: description,
    });

    return this.roleRepository.save(role);
  }

  // Memperbarui role
  async update(id: string, dto: UpdateRoleDto): Promise<Role> {
    const role = await this.findById(id);

    if (
      dto.description !== undefined &&
      dto.description !== null &&
      dto.description !== role.description
    ) {
      const existingRole = await this.roleRepository.findOne({
        where: {
          description: dto.description,
        },
        withDeleted: true,
      });

      if (existingRole && existingRole.id !== id) {
        throw new ConflictException(
          `Role dengan description ${dto.description} sudah ada`,
        );
      }

      role.description = dto.description;
    }

    return this.roleRepository.save(role);
  }

  // Menghapus role secara soft delete
  async remove(id: string) {
    await this.findById(id);

    await this.roleRepository.softDelete(id);

    return {
      message: `Role ${id} berhasil dihapus`,
      deletedId: id,
    };
  }

  // Menampilkan user yang memiliki role
  async getUsers(roleId: string): Promise<UserRole[]> {
    await this.findById(roleId);

    return this.userRoleRepository.find({
      where: {
        role_id: roleId,
      },
      relations: {
        user: true,
      },
    });
  }

  // Menambahkan user ke role
  async assignUser(
    roleId: string,
    userId: string,
  ): Promise<UserRole> {
    await this.findById(roleId);

    const user = await this.userRepository.findOne({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new NotFoundException(
        `User ${userId} tidak ditemukan`,
      );
    }

    const existingAssignment =
      await this.userRoleRepository.findOne({
        where: {
          role_id: roleId,
          user_id: userId,
        },
      });

    if (existingAssignment) {
      throw new ConflictException(
        'User sudah ditambahkan ke role ini',
      );
    }

    const assignment = this.userRoleRepository.create({
      role_id: roleId,
      user_id: userId,
    });

    return this.userRoleRepository.save(assignment);
  }

  // Menghapus user dari role
  async removeUser(roleId: string, userId: string) {
    await this.findById(roleId);

    const assignment = await this.userRoleRepository.findOne({
      where: {
        role_id: roleId,
        user_id: userId,
      },
    });

    if (!assignment) {
      throw new NotFoundException(
        'User tidak terdaftar pada role ini',
      );
    }

    await this.userRoleRepository.delete({
      role_id: roleId,
      user_id: userId,
    });

    return {
      message: 'User berhasil dihapus dari role',
    };
  }

  // Menampilkan permission yang dimiliki role
  async getPermissions(roleId: string): Promise<RolePermission[]> {
    await this.findById(roleId);

    return this.rolePermissionRepository.find({
      where: {
        role_id: roleId,
      },
      relations: {
        permission: true,
      },
    });
  }

  // Menambahkan permission ke role
  async assignPermission(
    roleId: string,
    permissionId: string,
  ): Promise<RolePermission> {
    await this.findById(roleId);

    const permission = await this.permissionRepository.findOne({
      where: {
        id: permissionId,
      },
    });

    if (!permission) {
      throw new NotFoundException(
        `Permission ${permissionId} tidak ditemukan`,
      );
    }

    const existingAssignment =
      await this.rolePermissionRepository.findOne({
        where: {
          role_id: roleId,
          permissions_id: permissionId,
        },
      });

    if (existingAssignment) {
      throw new ConflictException(
        'Permission sudah ditambahkan ke role ini',
      );
    }

    const assignment = this.rolePermissionRepository.create({
      role_id: roleId,
      permissions_id: permissionId,
    });

    return this.rolePermissionRepository.save(assignment);
  }

  // Menghapus permission dari role
  async removePermission(
    roleId: string,
    permissionId: string,
  ) {
    await this.findById(roleId);

    const assignment =
      await this.rolePermissionRepository.findOne({
        where: {
          role_id: roleId,
          permissions_id: permissionId,
        },
      });

    if (!assignment) {
      throw new NotFoundException(
        'Permission tidak terdaftar pada role ini',
      );
    }

    await this.rolePermissionRepository.delete({
      role_id: roleId,
      permissions_id: permissionId,
    });

    return {
      message: 'Permission berhasil dihapus dari role',
    };
  }
}
