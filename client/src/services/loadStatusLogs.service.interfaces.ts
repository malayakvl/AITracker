import type { LoadStatusType } from "@/consts/statuses.const.ts";

export interface ILoadStatusLogs {
  id: number;
  status: LoadStatusType;
  loadId: number;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export interface ILoadStatusLogsCreate {
  status: LoadStatusType;
  loadId: number;
}
