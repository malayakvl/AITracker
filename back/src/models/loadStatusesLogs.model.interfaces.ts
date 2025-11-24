import { IAuditableModel } from './abstract/auditable.model.interfaces';
import { LoadStatusType } from '../constant/statuses.const';

export interface ILoadStatusesLogs extends IAuditableModel {
  status: LoadStatusType;
  loadId: number;
}

export interface ILoadStatusesLogsCreationAttributes extends Omit<ILoadStatusesLogs, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}
