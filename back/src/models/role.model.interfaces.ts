import { IAuditableModel } from './abstract/auditable.model.interfaces';

export interface IRole extends IAuditableModel {
  name: string;
}

export interface IRoleCreationalAttributes extends Omit<IRole, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}
