import { Table, Column, DataType, ForeignKey, BelongsTo, AllowNull } from 'sequelize-typescript';
import User from './user.model';
import Roles from './role.model';
import { IUserRole, IUserRoleCreationalAttributes } from './userRole.model.interfaces';
import { BaseModel } from './abstract/base.model';

@Table({ tableName: 'user_roles', timestamps: false })
export default class UserRole extends BaseModel<IUserRole, IUserRoleCreationalAttributes> {
  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare userId: number;

  @ForeignKey(() => Roles)
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare roleId: number;

  @BelongsTo(() => User, { foreignKey: 'userId', onDelete: 'CASCADE', as: 'user' })
  declare user: User;

  @BelongsTo(() => Roles, { foreignKey: 'roleId', onDelete: 'CASCADE', as: 'role' })
  declare role: Roles;
}
