import { Static, Type } from '@sinclair/typebox';
import { baseQuerySchema } from '../schemas/base/base.schema';
import { ROLES_PERMISSIONS } from '../constant/roles.const';

const roleSchema = Type.Union([Type.Literal('all'), Type.Literal(ROLES_PERMISSIONS.BROKER), Type.Literal(ROLES_PERMISSIONS.ADMIN)]);

export const companyGetAllQuerySchema = Type.Intersect([
  baseQuerySchema,
  Type.Object({
    filters: Type.Optional(
      Type.Object({
        ['users.roles.name']: Type.Optional(roleSchema),
        isBlock: Type.Optional(Type.String()),
        createdAt_between: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  }),
]);

const UpdateCompanyBodySchema = Type.Partial(
  Type.Object({
    isBlock: Type.Boolean(),
  }),
);

export type CompanyGetCompanyQueryType = Static<typeof companyGetAllQuerySchema>;
export type UpdateCompanyDtoType = Static<typeof UpdateCompanyBodySchema>;

export default {
  getAll: {
    tags: ['Company'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    querystring: companyGetAllQuerySchema,
  },
  update: {
    tags: ['Company'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    body: UpdateCompanyBodySchema,
    security: [{ bearerAuth: [] }],
  },
};
