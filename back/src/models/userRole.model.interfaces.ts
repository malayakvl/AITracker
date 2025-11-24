import { IBaseModel } from './abstract/base.model.interfaces';

export interface IUserRole extends IBaseModel {
  userId: number;
  roleId: number;
}

export interface IUserRoleCreationalAttributes extends Omit<IUserRole, 'id'> {}
