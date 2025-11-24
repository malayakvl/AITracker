import { UserGetAllQueryType } from '../schemas/user.schema';

export interface ILoadOrderGetAllQueryInternal extends Omit<UserGetAllQueryType, 'filters'> {
  filters?: Omit<NonNullable<UserGetAllQueryType['filters']>, 'roles.name'> & {
    loadId?: Record<symbol, number> | number;
  };
}
