
import {
  Entity,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { Role } from './role.entity.js';
import { Permission } from '../../permissions/entities/permission.entity.js';

@Entity('role_permissions')
export class RolePermission {
  @PrimaryColumn('uuid', { name: 'role_id' })
  role_id: string;

  @PrimaryColumn('uuid', { name: 'permissions_id' })
  permissions_id: string;

  @ManyToOne(() => Role, (role) => role.rolePermissions)
  @JoinColumn({ name: 'role_id' })
  role: Relation<Role>;

  @ManyToOne(
    () => Permission,
    (permission) => permission.rolePermissions,
  )
  @JoinColumn({ name: 'permissions_id' })
  permission: Relation<Permission>;
}
