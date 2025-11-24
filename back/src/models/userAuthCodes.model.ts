import { Table, Column, DataType, Index, BelongsTo, ForeignKey } from 'sequelize-typescript';
import { AuditableModel } from './abstract/auditable.model';
import { IUserAuthCodes, IUserAuthCodesCreationAttributes } from './userAuthCodes.model.interfaces';
import User from './user.model';

@Table({
  tableName: 'user_auth_codes',
  timestamps: true,
  paranoid: true,
})
export default class UserAuthCodes extends AuditableModel<IUserAuthCodes, IUserAuthCodesCreationAttributes> {
  @Index
  @Column(DataType.STRING(4))
  declare code: string;

  @Column(DataType.DATE)
  declare expiresAt: Date;

  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  declare userId: number;

  @BelongsTo(() => User)
  declare user: User;
}
