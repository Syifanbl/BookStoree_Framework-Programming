
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreatePermissionDto } from './dto/create-permission.dto.js';
import { UpdatePermissionDto } from './dto/update-permission.dto.js';
import { Permission } from './entities/permission.entity.js';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {}

  // Mengambil seluruh permission
  findAll(): Promise<Permission[]> {
    return this.permissionRepository.find({
      order: { created_at: 'DESC' },
    });
  }

  // Mencari permission berdasarkan ID
  async findById(id: string): Promise<Permission> {
    const permission = await this.permissionRepository.findOneBy({ id });

    if (!permission) {
      throw new NotFoundException(
        `Permission ${id} tidak ditemukan`,
      );
    }

    return permission;
  }

  // Membuat permission baru
  async create(dto: CreatePermissionDto): Promise<Permission> {
    if (dto.description == null) {
      throw new BadRequestException('Description wajib diisi');
    }

    const permission = this.permissionRepository.create({
      description: dto.description,
    });

    return await this.permissionRepository.save(permission);
  }

  // Memperbarui permission
  async update(
    id: string,
    dto: UpdatePermissionDto,
  ): Promise<Permission> {
    const permission = await this.findById(id);

    if (dto.description !== undefined) {
      if (dto.description === null) {
        throw new BadRequestException(
          'Description tidak boleh null',
        );
      }

      permission.description = dto.description;
    }

    return await this.permissionRepository.save(permission);
  }

  // Menghapus permission secara soft delete
  async remove(
    id: string,
  ): Promise<{ message: string; deletedId: string }> {
    await this.findById(id);

    await this.permissionRepository.softDelete(id);

    return {
      message: `Permission ${id} berhasil dihapus`,
      deletedId: id,
    };
  }
}
