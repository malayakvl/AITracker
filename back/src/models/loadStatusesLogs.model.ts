import { Table, Column, DataType, Index, BelongsTo, ForeignKey } from 'sequelize-typescript';
import { AuditableModel } from './abstract/auditable.model';
import { LOAD_STATUSES, LoadStatusType } from '../constant/statuses.const';
import Load from './load.model';
import { ILoadStatusesLogs, ILoadStatusesLogsCreationAttributes } from './loadStatusesLogs.model.interfaces';

@Table({
  tableName: 'load_statuses_logs',
  timestamps: true,
  paranoid: true,
})
export default class LoadStatusesLogs extends AuditableModel<ILoadStatusesLogs, ILoadStatusesLogsCreationAttributes> {
  @Index
  @Column(DataType.ENUM(...(Object.values(LOAD_STATUSES) as string[])))
  declare status: LoadStatusType;

  @ForeignKey(() => Load)
  @Column(DataType.INTEGER)
  declare loadId: number;

  @BelongsTo(() => Load)
  declare load: Load;
}
