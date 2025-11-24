import { Table, Column, DataType, AllowNull, Unique, ForeignKey, BelongsTo, Scopes, HasMany } from 'sequelize-typescript';
import { ITrustedCarrier, ITrustedCarrierCreationalAttributes } from './trustedCarrier.model.interfaces';
import User from './user.model';
import Load from './load.model';
import { AuditableNotSoftDeleteModel } from './abstract/auditableNotSoftDelete.model';

@Scopes(() => ({
  one: {},
  all: {},
  list: {
    attributes: ['id', 'email'],
  },
}))
@Table({
  tableName: 'trusted_carriers',
  timestamps: true,
  paranoid: false,
  underscored: true,
})
export default class TrustedCarrier extends AuditableNotSoftDeleteModel<ITrustedCarrier, ITrustedCarrierCreationalAttributes> {
  @AllowNull(false)
  @Unique
  @Column({ type: DataType.STRING })
  declare externalId: string;

  @AllowNull(false)
  @Column({ type: DataType.STRING })
  declare firstName: string;

  @AllowNull(false)
  @Column({ type: DataType.STRING })
  declare lastName: string;

  @AllowNull(false)
  @Unique
  @Column({ type: DataType.STRING })
  declare email: string;

  @AllowNull(false)
  @Unique
  @Column({ type: DataType.STRING })
  declare phone: string;

  @AllowNull(false)
  @Unique
  @Column({ type: DataType.STRING })
  declare companyName: string;

  @ForeignKey(() => User)
  @Column({ field: 'broker_id', type: DataType.INTEGER })
  declare brokerId: number;

  @BelongsTo(() => User, { as: 'broker', foreignKey: 'brokerId' })
  declare broker: User;

  @HasMany(() => Load, 'trustedCarrierId')
  declare loads: Load[];

  @Column(DataType.BOOLEAN)
  declare isGod: boolean;
}
