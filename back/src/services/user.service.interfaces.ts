import { UserGetAllQueryType } from '../schemas/user.schema';

export interface IUserGetAllQueryInternal extends Omit<UserGetAllQueryType, 'filters'> {
  filters?: Omit<NonNullable<UserGetAllQueryType['filters']>, 'roles.name'> & {
    companyId?: number;
    id?: Record<symbol, number> | number;
    'roles.name'?: Record<symbol, string[]> | string;
    'users.roles.name'?: Record<symbol, string[]> | string;
  };
}

export interface IUserListQueryInternal {
  companyId?: number;
  id?: Record<symbol, number> | number;
  'roles.name'?: Record<symbol, string[]> | string;
  'users.roles.name'?: Record<symbol, string[]> | string;
}
