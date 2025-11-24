import { Table, Column, DataType, ForeignKey } from 'sequelize-typescript';
import User from './user.model';
import { ITeamLeadDispatcher, ITeamLeadDispatcherCreationalAttributes } from './teamLeadDispatcher.model.interfaces';
import { AuditableNotSoftDeleteModel } from './abstract/auditableNotSoftDelete.model';

@Table({ tableName: 'team_lead_dispatchers', timestamps: true })
export default class TeamLeadDispatcher extends AuditableNotSoftDeleteModel<ITeamLeadDispatcher, ITeamLeadDispatcherCreationalAttributes> {
  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  declare teamLeadDispatcherId: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  declare dispatcherId: number;
}
