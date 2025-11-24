import type { IRole } from "@/services/user.service.interfaces.ts";

export interface ICompany {
  id: number;
  name: string;
  mcNumber: string;
  isBlock: boolean;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  driverCount: number;
  dispatcherCount: number;
  createdAt: string;
  roles: IRole[];
}

export type ICompanyCreate = { id: number; isBlock: boolean };
