import { LOAD_STATUSES, type LoadStatusType } from "@/consts/statuses.const.ts";

export const LOAD_STATUS_LOGS_LABELS_BY_VALUE: Record<LoadStatusType, string> =
  {
    [LOAD_STATUSES.AVAILABLE]: "Available",
    [LOAD_STATUSES.ACCEPTED]: "Accepted",
    [LOAD_STATUSES.OPEN]: "Open",
    [LOAD_STATUSES.COVERED]: "Covered",
    [LOAD_STATUSES.DISPATCHED]: "Dispatched",
    [LOAD_STATUSES.AT_PICKUP]: "At pickup",
    [LOAD_STATUSES.LOADED]: "Loaded",
    [LOAD_STATUSES.IN_TRANSIT]: "In Transit",
    [LOAD_STATUSES.AT_CONSIGNED]: "At consigned",
    [LOAD_STATUSES.DELIVERED]: "Delivered",
    [LOAD_STATUSES.TONU]: "TONU",
  } as const;
