import { Static, Type } from '@sinclair/typebox';
import httpStatus from 'http-status';
import { baseQuerySchema } from '../schemas/base/base.schema';

export const LoadOrderGetAllQuerySchema = Type.Intersect([
  baseQuerySchema,
  Type.Object({
    filters: Type.Optional(
      Type.Object({
        createdAt_between: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  }),
]);

export const CreateLoadOrderSchema = Type.Object({
  driverId: Type.Optional(Type.Number()),
  dispatcherId: Type.Optional(Type.Number()),
  loadId: Type.Number(),
  brokerId: Type.Number(),
  trustedCarrierId: Type.Optional(Type.Number()),
  cost: Type.Number(),
  comment: Type.String(),
});

export type LoadOrderSchemaType = Static<typeof CreateLoadOrderSchema>;
export type LoadOrderGetAllQueryType = Static<typeof LoadOrderGetAllQuerySchema>;

export type LoadOrderDtoType = {
  driverId?: number;
  companyId?: number;
  dispatcherId?: number;
  loadId: number;
  brokerId: number;
  trustedCarrierId?: number;
  cost: number;
  comment: string;
};

export default {
  create: {
    tags: ['Load Order'],
    body: CreateLoadOrderSchema,
    response: {
      200: {
        description: httpStatus['200_MESSAGE'],
        content: {
          'application/json': {
            schema: CreateLoadOrderSchema,
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  getAllAndCoundByLoadId: {
    tags: ['Load Order'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    querystring: LoadOrderGetAllQuerySchema,
  },
  getAllByLoadId: {
    tags: ['Load Order'],
  },
  approveOrder: {
    tags: ['Load Order'],
  },
};
