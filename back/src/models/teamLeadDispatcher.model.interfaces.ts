import { IAuditableNotSoftDelete } from './abstract/auditableNotSoftDelete.model.interfaces';

export interface ITeamLeadDispatcher extends IAuditableNotSoftDelete {
  teamLeadDispatcherId: number;
  dispatcherId: number;
}

export interface ITeamLeadDispatcherCreationalAttributes extends Omit<ITeamLeadDispatcher, 'id' | 'createdAt' | 'updatedAt'> {}
