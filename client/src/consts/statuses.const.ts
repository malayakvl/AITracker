export const LOAD_STATUSES = {
  AVAILABLE: "available",
  ACCEPTED: "accepted",
  OPEN: "open",
  COVERED: "covered",
  DISPATCHED: "dispatched",
  AT_PICKUP: "at_pickup",
  LOADED: "loaded",
  IN_TRANSIT: "in_transit",
  AT_CONSIGNED: "at_consigned",
  DELIVERED: "delivered",
  TONU: "tonu",
} as const;

export type LoadStatusType = (typeof LOAD_STATUSES)[keyof typeof LOAD_STATUSES];

export const LOAD_STATUS_LABELS_BY_VALUE: Record<LoadStatusType, string> = {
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

export const LOAD_STATUS_BADGE_VARIANT: Record<
  LoadStatusType,
  "default" | "success" | "warning" | "danger" | "info"
> = {
  [LOAD_STATUSES.AVAILABLE]: "success",
  [LOAD_STATUSES.ACCEPTED]: "warning",
  [LOAD_STATUSES.OPEN]: "warning",
  [LOAD_STATUSES.COVERED]: "success",
  [LOAD_STATUSES.DISPATCHED]: "danger",
  [LOAD_STATUSES.AT_PICKUP]: "warning",
  [LOAD_STATUSES.LOADED]: "warning",
  [LOAD_STATUSES.IN_TRANSIT]: "warning",
  [LOAD_STATUSES.AT_CONSIGNED]: "warning",
  [LOAD_STATUSES.DELIVERED]: "warning",
  [LOAD_STATUSES.TONU]: "success",
} as const;
