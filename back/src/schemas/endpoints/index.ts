import { authSchemas } from './auth';
import { usersSchemas } from './users';

export const schemas = {
  auth: authSchemas,
  users: usersSchemas,
} as const;
