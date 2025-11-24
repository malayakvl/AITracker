import { LoadGetAllQueryType } from '../schemas/load.schema';
import { ParamsSchemaType } from '../schemas/base/base.schema';

export interface ILoadGetAllQueryTypeInternal extends Omit<LoadGetAllQueryType, 'filters'> {
  filters?: Omit<NonNullable<LoadGetAllQueryType['filters']>, 'status' | 'truckType'> & {
    brokerId?: Record<string, object> | number;
    trustedCarrierId?: number;
    driverId?: Record<string, object>;
    dispatcherId?: Record<string, object>;
    status?: string[];
    truckType?: string[];
  };
}

export interface ILoadDeleteQueryType extends ParamsSchemaType {
  brokerId?: number;
}
