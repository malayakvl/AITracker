import { IAuditableModel } from './abstract/auditable.model.interfaces';

export interface IFile extends IAuditableModel {
  path: string;
  createdById: number;
}

export interface IFileCreationAttributes extends Omit<IFile, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}
