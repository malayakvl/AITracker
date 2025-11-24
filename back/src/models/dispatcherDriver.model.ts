import { Table, Column, DataType, ForeignKey } from 'sequelize-typescript';
import User from './user.model';
import { AuditableNotSoftDeleteModel } from './abstract/auditableNotSoftDelete.model';
import { IDispatcherDriver, IDispatcherDriverCreationalAttributes } from './dispatcherDriver.model.interfaces';

@Table({ tableName: 'dispatcher_drivers', timestamps: true })
export default class DispatcherDriver extends AuditableNotSoftDeleteModel<IDispatcherDriver, IDispatcherDriverCreationalAttributes> {
  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  declare driverId: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  declare dispatcherId: number;
}
