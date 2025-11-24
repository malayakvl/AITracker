import type { IUser } from "@/services/user.service.interfaces.ts";

export interface ITrustedCarrier {
  id: number;
  externalId: string;
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  phone: string;
  broker: IUser;
  brokerId: number;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export interface ITrustedCarrierCreate {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
}

export type ITrustedCarrierList = Pick<ITrustedCarrier, "id" | "email">;
