import { Table, Column, DataType, AllowNull, Unique, BelongsToMany } from 'sequelize-typescript';
import User from './user.model';
import UserRoles from './userRole.model';
import { AuditableModel } from './abstract/auditable.model';
import { IRoleCreationalAttributes } from './role.model.interfaces';

@Table({ tableName: 'roles', timestamps: true })
export default class Role extends AuditableModel<Role, IRoleCreationalAttributes> {
  @AllowNull(false)
  @Unique
  @Column(DataType.STRING)
  declare name: string;

  @BelongsToMany(() => User, {
    through: () => UserRoles,
    foreignKey: 'roleId',
    otherKey: 'userId',
    as: 'users',
  })
  declare users: User[];
}
