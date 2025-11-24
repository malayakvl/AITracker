import { Table, Column, DataType, AllowNull, ForeignKey, BelongsTo, Scopes } from 'sequelize-typescript';
import User from './user.model';
import { AuditableModel } from './abstract/auditable.model';
import { ILoadComment, ILoadCommentCreationalAttributes } from './loadComment.model.interfaces';
import TrustedCarrier from './trustedCarrier.model';
import Load from './load.model';

@Scopes(() => ({
  one: {},
  all: {
    include: [
      {
        association: 'user',
        include: [{ association: 'roles', through: { attributes: [] } }],
        attributes: ['id', 'firstName', 'email', 'lastName', 'avatar', 'phone'],
        required: false,
      },
      { association: 'trustedCarrier', attributes: ['id', 'firstName', 'email', 'lastName', 'phone'], required: false },
    ],
  },
}))
@Table({
  tableName: 'load_comments',
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export default class LoadComment extends AuditableModel<ILoadComment, ILoadCommentCreationalAttributes> {
  @AllowNull(false)
  @Column({ type: DataType.TEXT })
  declare comment: string;

  @ForeignKey(() => User)
  @Column({ field: 'user_id', type: DataType.INTEGER })
  declare userId: number;

  @BelongsTo(() => User, { as: 'user', foreignKey: 'userId' })
  declare user: User;

  @ForeignKey(() => TrustedCarrier)
  @Column({ field: 'trusted_carrier_id', type: DataType.INTEGER })
  declare trustedCarrierId: number;

  @BelongsTo(() => TrustedCarrier, { as: 'trustedCarrier', foreignKey: 'trustedCarrierId' })
  declare trustedCarrier: TrustedCarrier;

  @ForeignKey(() => Load)
  @Column({ field: 'load_id', type: DataType.INTEGER })
  declare loadId: number;

  @BelongsTo(() => Load, { as: 'load', foreignKey: 'loadId' })
  declare load: Load;
}
