export const ROLES_PERMISSIONS = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  DISPATCHER: 'dispatcher',
  DRIVER: 'driver',
  BROKER: 'broker',
  ACCOUNTANT: 'accountant',
} as const;

export type RolesTypeValue = (typeof ROLES_PERMISSIONS)[keyof typeof ROLES_PERMISSIONS];
