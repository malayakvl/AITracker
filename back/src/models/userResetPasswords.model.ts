import { Table, Column, DataType, Index, BelongsTo, ForeignKey } from 'sequelize-typescript';
import { AuditableModel } from './abstract/auditable.model';
import { IUserResetPasswords, IUserResetPasswordsCreationAttributes } from './userResetPasswords.model.interfaces';
import User from './user.model';

@Table({
  tableName: 'user_reset_passwords',
  timestamps: true,
  paranoid: true,
})
export default class UserResetPasswords extends AuditableModel<IUserResetPasswords, IUserResetPasswordsCreationAttributes> {
  @Index({ unique: true })
  @Column(DataType.STRING())
  declare token: string;

  @Column(DataType.DATE)
  declare expiresAt: Date;

  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  declare userId: number;

  @BelongsTo(() => User)
  declare user: User;
}
