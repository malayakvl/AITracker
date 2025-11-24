import type { UserInfoFormData } from "@components/forms/UserInfoForm.tsx";
import type { ITruck } from "@/services/truck.service.interfaces.ts";
import type { IAuditableModel } from "@/services/abstract/base.service.interfaces.ts";
import type { RoleType } from "@/consts/roles.const.ts";

export interface IUserCompany {
  name: string;
  mcNumber: string;
  rating?: string;
  offeredPrice?: number;
  registrationDate?: string;
  website?: string;
}

export interface IRole extends IAuditableModel {
  name: RoleType;
}

export interface IUser extends IAuditableModel {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  avatar: string;
  isConfirmedEmail: boolean;
  isActive: boolean;
  roles: IRole[];
  companyId: number;
  company?: IUserCompany;
  truck?: ITruck;
  drivers?: IUser[];
  dispatchers?: IUser[];
}

export interface IUserCreate {
  firstName: string;
  lastName: string;
  isActive?: boolean;
  email: string;
  phone: string;
  password: string;
  role: string;
  driverIds?: number[];
  dispatcherIds?: number[];
  truckId?: number | null;
}

export interface ICurrentUserUpdateBody extends UserInfoFormData {
  avatar?: File | null;
}
