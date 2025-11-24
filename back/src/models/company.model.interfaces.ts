import { IAuditableModel } from './abstract/auditable.model.interfaces';
import { IUser } from 'src/models/user.model.interfaces';
import { IRole } from 'src/models/role.model.interfaces';

export interface ICompany extends IAuditableModel {
  name: string;
  mcNumber: string | null;
  isBlock: boolean;
  driverCount?: number;
  dispatcherCount?: number;
  users?: IUser[];
}

export interface ICompanySerialized extends IAuditableModel {
  name: string;
  mcNumber: string | null;
  isBlock: boolean;
  driverCount?: number;
  dispatcherCount?: number;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  roles?: IRole[];
}

export interface ICompanyCreationAttributes extends Omit<ICompany, 'id' | 'mcNumber' | 'createdAt' | 'updatedAt' | 'deletedAt'> {
  mcNumber?: string;
}
export interface ICompanyUpdateAttributes extends Pick<ICompany, 'isBlock' | 'name'> {}
