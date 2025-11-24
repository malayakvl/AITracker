import { IAuditableModel } from './abstract/auditable.model.interfaces';
import { IRole } from './role.model.interfaces';
import Load from './load.model';
import Truck from './truck.model';

export interface IUser extends IAuditableModel {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  avatar: string;
  isConfirmedEmail: boolean;
  isActive: boolean;
  roles: IRole[];
  dispatchers: IUser[];
  teamLeads: IUser[];
  companyId: number;
  loads: Load[];
  loadsAsDriver: Load[];
  trucks: Truck[];
}

export interface IUserCreationalAttributes
  extends Omit<
    IUser,
    | 'id'
    | 'isActive'
    | 'createdAt'
    | 'updatedAt'
    | 'deletedAt'
    | 'roles'
    | 'avatar'
    | 'dispatchers'
    | 'teamLeads'
    | 'loads'
    | 'loadsAsDriver'
    | 'trucks'
  > {}
