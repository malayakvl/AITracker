import { IAuditableModel } from './abstract/auditable.model.interfaces';

export interface IUserResetPasswords extends IAuditableModel {
  token: string;
  expiresAt: Date;
  userId: number;
}

export interface IUserResetPasswordsCreationAttributes extends Omit<IUserResetPasswords, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}
