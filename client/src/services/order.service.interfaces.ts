import type { IUser } from "@/services/user.service.interfaces.ts";
import type { ITruck } from "@/services/truck.service.interfaces.ts";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import type { ICompany } from "@/services/company.service.interfaces.ts";
import type { ITrustedCarrier } from "@/services/trustedCarrier.service.interfaces.ts";

export interface IOrder {
  id: number;
  driverId: number;
  companyId: number;
  dispatcherId: number;
  trustedCarrierId: number;
  loadId: number;
  brokerId: number;
  cost: number;
  comment: string;
  dispatcher: IUser;
  driver: IUser & { truck: ITruck };
  trustedCarrie: Pick<
    ITrustedCarrier,
    "id" | "firstName" | "lastName" | "phone" | "email" | "companyName"
  >;
  company: ICompany;
  load: Pick<ILoads, "loadId" | "id">;
  createdAt: string;
  isActive: boolean;
}

export interface IOrderCreate {
  dispatcherId: number;
  loadId: number;
  brokerId: number;
  driverId: number;
  cost: string;
  comment: string;
}
