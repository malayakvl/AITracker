export const ROLES = {
  DISPATCHER: "dispatcher",
  BROKER: "broker",
  DRIVER: "driver",
  ADMIN: "admin",
  SUPER_ADMIN: "super_admin",
  ACCOUNTANT: "accountant",
} as const;

export type RoleType = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_LABELS: Record<RoleType, string> = {
  [ROLES.DISPATCHER]: "Dispatcher",
  [ROLES.BROKER]: "Broker",
  [ROLES.DRIVER]: "Driver",
  [ROLES.ADMIN]: "Admin",
  [ROLES.SUPER_ADMIN]: "Super Admin",
  [ROLES.ACCOUNTANT]: "Accountant",
};

export const ROLE_BADGE_VARIANT: Record<
  RoleType,
  "default" | "success" | "warning" | "danger" | "info"
> = {
  [ROLES.DISPATCHER]: "info",
  [ROLES.BROKER]: "success",
  [ROLES.DRIVER]: "warning",
  [ROLES.ADMIN]: "danger",
  [ROLES.SUPER_ADMIN]: "danger",
  [ROLES.ACCOUNTANT]: "warning",
};

export const ROLES_VALUES = {
  [ROLES.BROKER]: "Shipper",
  [ROLES.ADMIN]: " Broker/Carrier",
} as const;

export const SELECTED_ROLES = Object.entries(ROLES_VALUES).map(
  ([key, label]) => ({
    label,
    value: key as RoleType,
  }),
);
