import { Table, Column, DataType, Scopes, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { AuditableModel } from './abstract/auditable.model';
import User from './user.model';
import { ITruck, ITruckCreationalAttributes } from './truck.model.interfaces';
import Company from './company.model';

@Scopes(() => ({
  one: {
    include: [{ association: 'driver', attributes: ['id', 'firstName', 'lastName'] }],
  },
  all: {
    include: [{ association: 'driver', attributes: ['id', 'firstName', 'lastName'] }],
  },
  list: {
    attributes: ['id', 'truckNumber'],
  },
}))
@Table({
  tableName: 'trucks',
})
export default class Truck extends AuditableModel<ITruck, ITruckCreationalAttributes> {
  @Column({ type: DataType.STRING, allowNull: false })
  declare truckNumber: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare truckVin: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare trailerNumber: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare trailerVin: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  declare yearOfIssue: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare make: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare model: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  declare weight: number;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare notes: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare truckType: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare trailerLength: number;

  @Column({
    type: DataType.TEXT,
    defaultValue: '[]',
    // eslint-disable-next-line no-unused-vars
    get(this: Truck) {
      const rawValue = this.getDataValue('equipment') as unknown;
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
    set(this: Truck, value: string[] | string) {
      if (typeof value === 'string') {
        this.setDataValue('equipment', value as any);
      } else {
        this.setDataValue('equipment', JSON.stringify(value) as any);
      }
    },
  })
  declare equipment: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, field: 'driver_id', allowNull: true })
  declare driverId: number | null;

  @BelongsTo(() => User, 'driverId')
  declare driver: User | null;

  @ForeignKey(() => Company)
  @Column({ type: DataType.INTEGER, field: 'company_id', allowNull: true })
  declare companyId: number | null;

  @BelongsTo(() => Company, 'companyId')
  declare company: Company | null;
}
