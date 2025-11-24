import { IAuditableModel } from './abstract/auditable.model.interfaces';

export interface IUserAuthCodes extends IAuditableModel {
  code: string;
  expiresAt: Date;
  userId: number;
}

export interface IUserAuthCodesCreationAttributes extends Omit<IUserAuthCodes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}
export interface IUserAuthCodesUpdateAttributes extends Pick<IUserAuthCodes, 'expiresAt' | 'code'> {}
