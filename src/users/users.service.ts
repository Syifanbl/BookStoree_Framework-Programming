
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './entities/user.entity.js';
import { UserRole } from './entities/user-role.entity.js';
import { Role } from '../roles/entities/role.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(UserRole)
    private readonly userRoleRepository: Repository<UserRole>,
  ) {}

  // Mencari user berdasarkan email untuk proses login
  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();
  }

  // Mencari user berdasarkan ID untuk validasi JWT
  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(
        `User dengan ID ${id} tidak ditemukan`,
      );
    }

    return user;
  }

  // Mengambil user beserta role dan permission
  async findUserPermissions(id: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id },
      relations: {
        userRoles: {
          role: {
            rolePermissions: {
              permission: true,
            },
          },
        },
      },
    });
  }

  // Menetapkan role kepada user
  async assignRole(userId: string, roleId: string) {
    // Periksa apakah user tersedia
    await this.findById(userId);

    // Periksa apakah role tersedia
    const role = await this.userRepository.manager.findOne(Role, {
      where: { id: roleId },
    });

    if (!role) {
      throw new NotFoundException(
        `Role dengan ID ${roleId} tidak ditemukan`,
      );
    }

    // Periksa apakah relasi sudah ada
    const existing = await this.userRoleRepository.findOne({
      where: {
        user_id: userId,
        role_id: roleId,
      },
    });

    if (existing) {
      throw new ConflictException(
        'Role sudah diberikan kepada user ini',
      );
    }

    // Simpan relasi user dengan role
    const userRole = this.userRoleRepository.create({
      user_id: userId,
      role_id: roleId,
    });

    await this.userRoleRepository.save(userRole);

    return {
      success: true,
      message: 'Role berhasil diberikan kepada user',
      data: {
        user_id: userId,
        role_id: roleId,
      },
    };
  }
}
