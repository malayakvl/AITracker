import {
  Table,
  Column,
  DataType,
  AllowNull,
  Unique,
  Default,
  BelongsToMany,
  Scopes,
  ForeignKey,
  HasMany,
  BelongsTo,
  HasOne,
} from 'sequelize-typescript';
import Roles from './role.model';
import UserRoles from './userRole.model';
import { IUser, IUserCreationalAttributes } from './user.model.interfaces';
import { AuditableModel } from './abstract/auditable.model';
import Company from './company.model';
import TeamLeadDispatcher from './teamLeadDispatcher.model';
import Load from './load.model';
import Truck from './truck.model';
import DispatcherDriver from './dispatcherDriver.model';

@Scopes(() => ({
  one: {
    include: [
      { association: 'roles', through: { attributes: [] } },
      { association: 'dispatchers', through: { attributes: [] } },
      { association: 'drivers', through: { attributes: [] } },
      { association: 'company', attributes: ['id', 'name'] },
      { association: 'truck', attributes: ['id', 'truckNumber'] },
    ],
  },
  oneByID: {
    include: [
      { association: 'roles', through: { attributes: [] } },
      { association: 'company', attributes: ['id', 'mcNumber', 'name'] },
    ],
  },
  all: {
    include: [{ association: 'roles', attributes: ['name'], through: { attributes: [] } }],
  },
  list: {
    attributes: ['id', 'firstName', 'lastName'],
    include: [{ association: 'roles', attributes: [] }],
  },
}))
@Table({ tableName: 'users', timestamps: true })
export default class User extends AuditableModel<IUser, IUserCreationalAttributes> {
  @AllowNull(false)
  @Column({ type: DataType.STRING })
  declare firstName: string;

  @AllowNull(false)
  @Column({ type: DataType.STRING })
  declare lastName: string;

  @AllowNull(false)
  @Unique
  @Column(DataType.STRING)
  declare email: string;

  @AllowNull(false)
  @Unique
  @Column(DataType.STRING)
  declare phone: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare password: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare avatar: string;

  @AllowNull(false)
  @Default(true)
  @Column({ type: DataType.BOOLEAN })
  declare isActive: boolean;

  @AllowNull(false)
  @Default(false)
  @Column({ type: DataType.BOOLEAN })
  declare isConfirmedEmail: boolean;

  @ForeignKey(() => Company)
  @Column
  declare companyId: number;

  @BelongsTo(() => Company, { as: 'company', foreignKey: 'companyId' })
  declare company: Company;

  @BelongsToMany(() => Roles, () => UserRoles)
  declare roles: Roles[];

  @BelongsToMany(() => User, () => TeamLeadDispatcher, 'team_lead_dispatcher_id', 'dispatcher_id')
  declare dispatchers: User[];

  @BelongsToMany(() => User, () => TeamLeadDispatcher, 'dispatcher_id', 'team_lead_dispatcher_id')
  declare teamLeads: User[];

  @BelongsToMany(() => User, () => DispatcherDriver, 'dispatcher_id', 'driver_id')
  declare drivers: User[];

  @BelongsToMany(() => User, () => DispatcherDriver, 'driver_id', 'dispatcher_id')
  declare dispatcherArr: User[];

  @HasMany(() => Load, 'dispatcherId')
  declare loads: Load[];

  @HasMany(() => Load, 'driverId')
  declare loadsAsDriver: Load[];

  @HasOne(() => Truck, { as: 'truck', foreignKey: 'driverId' })
  declare truck: Truck;
}
