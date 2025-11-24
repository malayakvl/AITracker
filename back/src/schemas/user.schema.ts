import httpStatus from 'http-status';
import { Static, Type } from '@sinclair/typebox';
import { baseParamsSchema, baseQuerySchema } from './base/base.schema';
import { ROLES_PERMISSIONS } from '../constant/roles.const';

const GetCurrentUserSchema = Type.Object({
  id: Type.Number(),
});

const GetOneUserParamsSchema = Type.Object({
  id: Type.Number(),
});

const GetAvailableDriversParamsSchema = Type.Object({
  truckType: Type.String({ minLength: 1 }),
});

const CreateUserBodySchema = Type.Object({
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String(),
  phone: Type.String(),
  password: Type.String(),
  mcNumber: Type.String(),
  company: Type.String(),
  role: Type.String(),
  driverIds: Type.Optional(Type.Array(Type.Number())),
  dispatcherIds: Type.Optional(Type.Array(Type.Number())),
  truckId: Type.Optional(Type.Number()),
});

const UpdateUserBodySchema = Type.Partial(
  Type.Object({
    firstName: Type.String(),
    lastName: Type.String(),
    email: Type.String(),
    phone: Type.String(),
    password: Type.String(),
    company: Type.Optional(Type.String()),
    currentPassword: Type.Optional(Type.String()),
    driverIds: Type.Optional(Type.Array(Type.Number())),
    dispatcherIds: Type.Optional(Type.Array(Type.Number())),
    truckId: Type.Optional(Type.Number()),
  }),
);

const GetCurrentUserResponse = Type.Object({
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String(),
  phone: Type.String(),
  roles: Type.String(),
});

const roleSchema = Type.Union([
  Type.Literal('all'),
  Type.Literal(ROLES_PERMISSIONS.DISPATCHER),
  Type.Literal(ROLES_PERMISSIONS.ADMIN),
  Type.Literal(ROLES_PERMISSIONS.ACCOUNTANT),
  Type.Literal(ROLES_PERMISSIONS.DRIVER),
]);

export const userGetAllQuerySchema = Type.Intersect([
  baseQuerySchema,
  Type.Object({
    filters: Type.Optional(
      Type.Object({
        ['roles.name']: Type.Optional(roleSchema),
        isActive: Type.Optional(Type.String()),
        createdAt_between: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  }),
]);

export const userListQuerySchema = Type.Object({
  ['roles.name']: roleSchema,
});

const GetOneUserResponse = Type.Object({});
const CreateUserResponse = Type.Object({});

export type GetCurrentUserType = Static<typeof GetCurrentUserSchema>;
export type GetOneUserParamsType = Static<typeof GetOneUserParamsSchema>;
export type GetAvailableDriversParamsType = Static<typeof GetAvailableDriversParamsSchema>;
export type CreateUserDtoType = Static<typeof CreateUserBodySchema>;
export type UpdateUserDtoType = Static<typeof UpdateUserBodySchema>;
export type UserGetAllQueryType = Static<typeof userGetAllQuerySchema>;
export type UserListQueryType = Static<typeof userListQuerySchema>;

export default {
  getCurrentUser: {
    tags: ['User private'],
    response: {
      200: {
        description: httpStatus['200_MESSAGE'],
        content: {
          'application/json': {
            schema: GetCurrentUserResponse,
          },
        },
      },
    },
  },
  findAll: {
    tags: ['User private'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    querystring: userGetAllQuerySchema,
  },
  list: {
    tags: ['trustedCarrier'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    querystring: userListQuerySchema,
  },
  delete: {
    tags: ['User private'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    params: baseParamsSchema,
  },
  getOne: {
    tags: ['User private'],
    params: GetOneUserParamsSchema,
    response: {
      200: {
        description: httpStatus['200_MESSAGE'],
        content: {
          'application:json': {
            schema: GetOneUserResponse,
          },
        },
      },
    },
  },
  create: {
    tags: ['User public'],
    body: CreateUserBodySchema,
    response: {
      200: {
        description: httpStatus['200_MESSAGE'],
        content: {
          'application:json': {
            schema: CreateUserResponse,
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },

  update: {
    tags: ['User private'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    body: UpdateUserBodySchema,
    security: [{ bearerAuth: [] }],
  },

  getAvailableDrivers: {
    tags: ['User private'],
    params: GetAvailableDriversParamsSchema,
    response: {
      200: {
        description: httpStatus['200_MESSAGE'],
        content: {
          'application:json': {
            schema: GetOneUserResponse,
          },
        },
      },
    },
  },
};
