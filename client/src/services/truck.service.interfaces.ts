import type { IAuditableModel } from "@/services/abstract/base.service.interfaces.ts";
import type { IUser } from "@/services/user.service.interfaces.ts";
import type { TruckTypeValue } from "@/consts/truckTypes.const.ts";

export interface ITruck extends IAuditableModel {
  driverId: number | null;
  companyId: number | null;
  driver: IUser | null;
  truckNumber: string;
  truckVin: string;
  trailerNumber: string;
  trailerVin: string;
  yearOfIssue: string;
  make: string;
  model: string;
  weight: number;
  notes: string;
  truckType: TruckTypeValue;
  trailerLength: number;
  equipment: string[];
}

export interface ITruckCreate {
  truckNumber: string;
  truckVin: string;
  trailerNumber: string;
  trailerVin: string;
  yearOfIssue: string;
  make: string;
  model: string;
  weight: number;
  notes: string;
  truckType: TruckTypeValue;
  trailerLength: number;
  equipment: string[];
}
