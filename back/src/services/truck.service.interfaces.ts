import { TruckCountQueryType, TruckGetAllQueryType } from '../schemas/truck.schema';

export interface ITruckGetAllQueryInternal extends Omit<TruckGetAllQueryType, 'filters'> {
  filters?: Omit<NonNullable<TruckGetAllQueryType['filters']>, 'truckType'> & {
    companyId?: number;
    truckType?: Record<symbol, string[]> | string;
  };
}

export interface ITruckCountQueryInternal extends Omit<TruckCountQueryType, 'filters'> {
  filters?: Omit<NonNullable<TruckCountQueryType['filters']>, 'truckType'> & {
    companyId?: number;
  };
}
