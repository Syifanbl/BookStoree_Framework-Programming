
import 'dotenv/config';
import * as bcrypt from 'bcrypt';

import dataSource from '../../config/data-source.js';

import { User } from '../../users/entities/user.entity.js';
import { UserRole } from '../../users/entities/user-role.entity.js';
import { Role } from '../../roles/entities/role.entity.js';
import { RolePermission } from '../../roles/entities/role-permission.entity.js';
import { Permission } from '../../permissions/entities/permission.entity.js';

async function seed() {
  try {
    await dataSource.initialize();

    console.log('Database berhasil terhubung');

    const userRepository = dataSource.getRepository(User);
    const userRoleRepository = dataSource.getRepository(UserRole);
    const roleRepository = dataSource.getRepository(Role);
    const permissionRepository = dataSource.getRepository(Permission);
    const rolePermissionRepository =
      dataSource.getRepository(RolePermission);

    // Membuat role Admin jika belum tersedia
    let adminRole = await roleRepository.findOneBy({
      description: 'Admin',
    });

    if (!adminRole) {
      adminRole = await roleRepository.save(
        roleRepository.create({
          description: 'Admin',
        }),
      );

      console.log('Role Admin berhasil dibuat');
    }

    // Daftar permission
    const permissions = [
      'user.create',
      'user.read',
      'user.update',
      'user.delete',

      'role.create',
      'role.read',
      'role.update',
      'role.delete',
      'role.manage',

      'permission.create',
      'permission.read',
      'permission.update',
      'permission.delete',
    ];

    // Membuat permission dan menghubungkannya ke Admin
    for (const description of permissions) {
      let permission = await permissionRepository.findOneBy({
        description,
      });

      if (!permission) {
        permission = await permissionRepository.save(
          permissionRepository.create({ description }),
        );

        console.log(`Permission ${description} berhasil dibuat`);
      }

      const existing = await rolePermissionRepository.findOneBy({
        role_id: adminRole.id,
        permissions_id: permission.id,
      });

      if (!existing) {
        await rolePermissionRepository.save(
          rolePermissionRepository.create({
            role_id: adminRole.id,
            permissions_id: permission.id,
          }),
        );
      }
    }

    console.log('Semua permission berhasil dihubungkan ke Admin');

    // Membuat akun Admin jika belum tersedia
    const email = 'admin@api-a.com';
    const password = process.env.SEED_ADMIN_PASSWORD || 'Admin123!';

    let adminUser = await userRepository.findOneBy({ email });

    if (!adminUser) {
      const hashedPassword = await bcrypt.hash(password, 10);

      adminUser = await userRepository.save(
        userRepository.create({
          nama: 'Administrator',
          email,
          phone: '081234567890',
          alamat: 'Tegal',
          password: hashedPassword,
        }),
      );

      console.log('Akun Admin berhasil dibuat');
    }

    // Menghubungkan akun Admin dengan role Admin
    const existingUserRole = await userRoleRepository.findOneBy({
      user_id: adminUser.id,
      role_id: adminRole.id,
    });

    if (!existingUserRole) {
      await userRoleRepository.save(
        userRoleRepository.create({
          user_id: adminUser.id,
          role_id: adminRole.id,
        }),
      );
    }

    console.log('Role Admin berhasil dihubungkan ke akun Admin');

    console.log('================================');
    console.log('SEEDING BERHASIL');
    console.log('Email:', email);
    console.log('================================');
  } catch (error) {
    console.error('Seeding gagal:', error);
    process.exitCode = 1;
  } finally {
    if (dataSource.isInitialized) {
      await dataSource.destroy();
    }
  }
}

seed();
