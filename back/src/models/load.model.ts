import { Table, Column, DataType, ForeignKey, BelongsTo, HasMany, Default, Scopes, Unique, Index } from 'sequelize-typescript';
import { AuditableModel } from './abstract/auditable.model';
import { ILoadCreationalAttributes, ILoad } from './load.model.interfaces';
import { LOAD_STATUSES, LoadStatusType } from '../constant/statuses.const';
import User from './user.model';
import LoadStatusesLogs from './loadStatusesLogs.model';
import LoadOrder from './loadOrder.model';
import TrustedCarrier from './trustedCarrier.model';
import LoadFile from './loadFile.model';

@Scopes(() => ({
  one: {
    include: [
      {
        association: 'broker',
        attributes: ['id', 'firstName', 'lastName', 'avatar', 'phone'],
        include: [{ association: 'company', attributes: ['id', 'mcNumber', 'name'] }],
      },
      { association: 'dispatcher', attributes: ['id', 'firstName', 'lastName', 'avatar', 'phone'] },
      { association: 'driver', attributes: ['id', 'firstName', 'lastName', 'avatar', 'phone'] },
      { association: 'trustedCarrie', attributes: ['id', 'firstName', 'lastName', 'phone'] },
      { association: 'statusLogs', attributes: ['status', 'createdAt'] },
      { association: 'loadFiles', attributes: ['fileType', 'file_id'], include: [{ association: 'file', attributes: ['id', 'path'] }] },
    ],
  },
  pdf: {
    attributes: ['loadId', 'rate', 'mileage', 'pickUpLocation', 'deliveryLocation', 'commodity', 'weight', 'notes', 'brokerId'],
    include: [
      {
        association: 'broker',
        attributes: ['email', 'phone'],
        include: [{ association: 'company', attributes: ['mcNumber', 'name'] }],
      },
      { association: 'trustedCarrie', attributes: ['phone', 'companyName', 'email'] },
      {
        association: 'dispatcher',
        attributes: ['email', 'phone'],
        include: [{ association: 'company', attributes: ['id', 'name'] }],
      },
    ],
  },
  all: {},
}))
@Table({
  tableName: 'loads',
  timestamps: true,
  paranoid: true,
})
export default class Load extends AuditableModel<ILoad, ILoadCreationalAttributes> {
  @Unique
  @Column(DataType.STRING)
  declare loadId: string;

  @Index
  @Column(DataType.ENUM(...(Object.values(LOAD_STATUSES) as string[])))
  declare status: LoadStatusType;

  @Default(0)
  @Column(DataType.FLOAT)
  declare rate: number;

  @Default(0)
  @Column(DataType.FLOAT)
  declare mileage: number;

  @Default('')
  @Column(DataType.TEXT)
  declare commodity: string;

  @Default(0)
  @Column(DataType.FLOAT)
  declare weight: number;

  @Default(0)
  @Column(DataType.FLOAT)
  declare height: number;

  @Default(0)
  @Column(DataType.FLOAT)
  declare length: number;

  @Default('')
  @Column(DataType.STRING(1000))
  declare pickUpLocation: string;

  @Default(0)
  @Column(DataType.DECIMAL(10, 7))
  declare pickUpLat: number;

  @Default(0)
  @Column(DataType.DECIMAL(10, 7))
  declare pickUpLng: number;

  @Default('')
  @Column(DataType.STRING)
  declare pickUpCity: string;

  @Default('')
  @Column(DataType.STRING)
  declare pickUpPolitical: string;

  @Column(DataType.DATE)
  declare pickUpDate: Date;

  @Default(false)
  @Column(DataType.BOOLEAN)
  declare pickUpAppointment: boolean;

  @Column(DataType.TEXT)
  declare pickUpNote: string;

  @Default('')
  @Column(DataType.STRING(1000))
  declare deliveryLocation: string;

  @Default(0)
  @Column(DataType.DECIMAL(10, 7))
  declare deliveryLat: number;

  @Default(0)
  @Column(DataType.DECIMAL(10, 7))
  declare deliveryLng: number;

  @Default('')
  @Column(DataType.STRING)
  declare deliveryCity: string;

  @Default('')
  @Column(DataType.STRING)
  declare deliveryPolitical: string;

  @Column(DataType.DATE)
  declare deliveryDate: Date;

  @Default(false)
  @Column(DataType.BOOLEAN)
  declare deliveryAppointment: boolean;

  @Default('')
  @Column(DataType.TEXT)
  declare deliveryNote: string;

  @Default(0)
  @Column(DataType.FLOAT)
  declare expenses: number;

  @Default('')
  @Column(DataType.TEXT)
  declare notes: string;

  @Default(false)
  @Column(DataType.BOOLEAN)
  declare isAlert: boolean;

  @Default('')
  @Column(DataType.STRING)
  declare customerFirstName: string;

  @Default('')
  @Column(DataType.STRING)
  declare customerLastName: string;

  @Default('')
  @Column(DataType.STRING)
  declare customerPhone: string;

  @Default('')
  @Column(DataType.STRING)
  declare truckType: string;

  @Column({
    type: DataType.TEXT,
    defaultValue: '[]',
    // eslint-disable-next-line no-unused-vars
    get(this: Load) {
      const rawValue = this.getDataValue('stops') as unknown;
      if (!rawValue) return [];
      if (typeof rawValue === 'string') {
        try {
          return JSON.parse(rawValue);
        } catch {
          return [];
        }
      }
      return rawValue;
    },
    // eslint-disable-next-line no-unused-vars
    set(this: Load, value: { address?: string; lat?: number; lng?: number }[] | string) {
      if (typeof value === 'string') {
        this.setDataValue('stops', value as any);
      } else {
        this.setDataValue('stops', JSON.stringify(value) as any);
      }
    },
  })
  declare stops: { address?: string; lat?: number; lng?: number }[] | string;

  @ForeignKey(() => Load)
  @Column(DataType.INTEGER)
  declare parentId: number;

  @BelongsTo(() => Load, 'parentId')
  declare parent?: Load;

  @HasMany(() => Load, 'parentId')
  declare children?: Load[];

  @HasMany(() => LoadStatusesLogs)
  declare statusLogs: LoadStatusesLogs[];

  @HasMany(() => LoadFile)
  declare loadFiles: LoadFile[];

  @ForeignKey(() => User)
  @Column({ field: 'broker_id', type: DataType.INTEGER })
  declare brokerId: number;

  @BelongsTo(() => User, { as: 'broker', foreignKey: 'brokerId' })
  declare broker: User;

  @ForeignKey(() => User)
  @Column({ field: 'dispatcher_id', type: DataType.INTEGER })
  declare dispatcherId: number | null;

  @BelongsTo(() => User, { as: 'dispatcher', foreignKey: 'dispatcherId' })
  declare dispatcher: User | null;

  @ForeignKey(() => User)
  @Column({ field: 'driver_id', type: DataType.INTEGER })
  declare driverId: number | null;

  @BelongsTo(() => User, { as: 'driver', foreignKey: 'driverId' })
  declare driver: User | null;

  @ForeignKey(() => TrustedCarrier)
  @Column({ field: 'trusted_carrier_id', type: DataType.INTEGER })
  declare trustedCarrierId: number | null;

  @BelongsTo(() => TrustedCarrier, { as: 'trustedCarrie', foreignKey: 'trustedCarrierId' })
  declare trustedCarrie: TrustedCarrier;

  @HasMany(() => LoadOrder)
  declare orders: LoadOrder[];
}
