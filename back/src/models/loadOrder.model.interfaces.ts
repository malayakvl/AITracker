import { IAuditableModel } from './abstract/auditable.model.interfaces';
import User from 'src/models/user.model';
import { IUser } from 'src/models/user.model.interfaces';
import Company from 'src/models/company.model';
import { ICompany } from 'src/models/company.model.interfaces';

export interface ILoadOrder extends IAuditableModel {
  driverId?: number;
  companyId?: number;
  dispatcherId?: number;
  loadId: number;
  brokerId: number;
  trustedCarrierId?: number | null;
  cost: number;
  comment: string;
  driver: User | IUser;
  dispatcher: User | IUser;
  broker: User | IUser;
  company: Company | ICompany;
  isArchived?: boolean;
  isActive?: boolean;
}

export interface ILoadOrderCreationAttributes
  extends Omit<ILoadOrder, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'driver' | 'dispatcher' | 'broker' | 'company'> {}

export interface ILoadOrderUpdateAttributes extends Pick<ILoadOrder, 'isActive'> {}
