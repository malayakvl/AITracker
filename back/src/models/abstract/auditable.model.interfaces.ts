import { IBaseModel } from './base.model.interfaces';

export interface IAuditableModel extends IBaseModel {
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}
