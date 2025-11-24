import { IBaseModel } from './base.model.interfaces';

export interface IAuditableNotSoftDelete extends IBaseModel {
  createdAt?: Date;
  updatedAt?: Date;
}
