import { IAuditableModel } from './abstract/auditable.model.interfaces';
import { LoadCreateType } from '../schemas/load.schema';
import User from './user.model';
import { IUser } from '../models/user.model.interfaces';
import { ILoadFile } from './loadFile.model.interfaces';

export interface ILoad extends IAuditableModel, ILoadCreationalAttributes {
  stops: { address?: string; lat?: number; lng?: number }[];
  dispatcherId: number | null;
  dispatcher: User | null;
  driverId: number | null;
  trustedCarrierId: number | null;
  driver: User | IUser | null;
  broker: User | IUser | null;
  loadFiles: ILoadFile[];
}

export interface ILoadCreationalAttributes extends LoadCreateType {
  loadId: string;
}
