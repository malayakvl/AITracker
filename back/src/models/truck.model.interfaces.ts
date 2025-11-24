import { IAuditableModel } from './abstract/auditable.model.interfaces';
import User from './user.model';

export interface ITruck extends IAuditableModel {
  driverId: number | null;
  companyId: number | null;
  driver: User | null;
  truckNumber: string;
  truckVin: string;
  trailerNumber: string;
  trailerVin: string;
  yearOfIssue: string;
  make: string;
  model: string;
  weight: number;
  notes: string;
  truckType: string;
  trailerLength: number;
  equipment: string[];
}

export interface ITruckCreationalAttributes extends Omit<ITruck, 'id' | 'driver' | 'driverId' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}
