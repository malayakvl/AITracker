import { Table, Column, DataType, ForeignKey, BelongsTo, Default, Scopes } from 'sequelize-typescript';
import { AuditableModel } from './abstract/auditable.model';
import User from './user.model';
import { ILoadOrder, ILoadOrderCreationAttributes } from './loadOrder.model.interfaces';
import Company from './company.model';
import Load from './load.model';
import TrustedCarrier from './trustedCarrier.model';

@Scopes(() => ({
  all: {
    include: [
      {
        association: 'dispatcher',
        attributes: ['id', 'firstName', 'lastName', 'phone', 'avatar', 'email'],
      },
      { association: 'company', attributes: ['id', 'name', 'mcNumber'] },
      { association: 'load', attributes: ['id', 'loadId'] },
      { association: 'trustedCarrie', attributes: ['id', 'firstName', 'lastName', 'phone', 'email', 'companyName'] },
    ],
    paranoid: false,
  },
}))
@Table({
  tableName: 'load_orders',
  timestamps: true,
  paranoid: true,
})
export default class LoadOrder extends AuditableModel<ILoadOrder, ILoadOrderCreationAttributes> {
  @Column(DataType.FLOAT)
  declare cost: number;

  @Column(DataType.TEXT('long'))
  declare comment: string;

  @ForeignKey(() => User)
  @Column({ field: 'broker_id', type: DataType.INTEGER })
  declare brokerId: number;

  @BelongsTo(() => User, { as: 'broker', foreignKey: 'brokerId' })
  declare broker: User;

  @ForeignKey(() => User)
  @Column({ field: 'dispatcher_id', type: DataType.INTEGER })
  declare dispatcherId: number | null;

  @BelongsTo(() => User, { as: 'dispatcher', foreignKey: 'dispatcherId' })
  declare dispatcher: User;

  @ForeignKey(() => User)
  @Column({ field: 'driver_id', type: DataType.INTEGER })
  declare driverId: number | null;

  @BelongsTo(() => User, { as: 'driver', foreignKey: 'driverId' })
  declare driver: User;

  @ForeignKey(() => Company)
  @Column({ field: 'company_id', type: DataType.INTEGER })
  declare companyId: number | null;

  @BelongsTo(() => Company, { as: 'company', foreignKey: 'companyId' })
  declare company: Company;

  @ForeignKey(() => Load)
  @Column({ field: 'load_id', type: DataType.INTEGER })
  declare loadId: number;

  @BelongsTo(() => Load, { as: 'load', foreignKey: 'loadId' })
  declare load: Load;

  @ForeignKey(() => TrustedCarrier)
  @Column({ field: 'trusted_carrier_id', type: DataType.INTEGER })
  declare trustedCarrierId: number | null;

  @BelongsTo(() => TrustedCarrier, { as: 'trustedCarrie', foreignKey: 'trustedCarrierId' })
  declare trustedCarrie: TrustedCarrier;

  @Default(false)
  @Column(DataType.BOOLEAN)
  declare isArchived: boolean;

  @Default(false)
  @Column(DataType.BOOLEAN)
  declare isActive: boolean;
}
