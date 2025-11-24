import type { ILoads } from "@/services/loads.service.interfaces.ts";
import type { IUser } from "@/services/user.service.interfaces.ts";
import type { ITrustedCarrier } from "@/services/trustedCarrier.service.interfaces.ts";

export interface ILoadComment {
  id: number;
  trustedCarrierId: number | null;
  userId: number | null;
  loadId: number;
  comment: string;
  load: ILoads;
  user: IUser;
  trustedCarrier: ITrustedCarrier;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export interface ILoadCommentCreate {
  loadId: number;
  comment: string;
}
