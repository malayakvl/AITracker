import { IAuditableNotSoftDelete } from './abstract/auditableNotSoftDelete.model.interfaces';

export interface IDispatcherDriver extends IAuditableNotSoftDelete {
  driverId: number;
  dispatcherId: number;
}

export interface IDispatcherDriverCreationalAttributes extends Omit<IDispatcherDriver, 'id' | 'createdAt' | 'updatedAt'> {}
