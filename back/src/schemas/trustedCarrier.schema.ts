import { Static, Type } from '@sinclair/typebox';
import { baseParamsSchema, baseQuerySchema } from './base/base.schema';

const trustedCarrierCreateSchema = Type.Object({
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String({ format: 'email' }),
  phone: Type.String({ minLength: 10 }),
  companyName: Type.String(),
});

const trustedCarrierUpdateSchema = Type.Partial(trustedCarrierCreateSchema);

export const trustedCarrierGetAllQuerySchema = Type.Intersect([baseQuerySchema]);

export type TrustedCarrierCreateType = Static<typeof trustedCarrierCreateSchema>;
export type TrustedCarrierUpdateType = Static<typeof trustedCarrierUpdateSchema>;
export type TrustedCarrierGetAllQueryType = Static<typeof trustedCarrierGetAllQuerySchema>;

export const trustedCarrierSchema = {
  create: {
    tags: ['trustedCarrier'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    body: trustedCarrierCreateSchema,
  },
  update: {
    tags: ['trustedCarrier'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    params: baseParamsSchema,
    body: trustedCarrierUpdateSchema,
  },
  findAll: {
    tags: ['trustedCarrier'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    querystring: trustedCarrierGetAllQuerySchema,
  },
  findOne: {
    tags: ['trustedCarrier'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    params: baseParamsSchema,
  },
  delete: {
    tags: ['trustedCarrier'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    params: baseParamsSchema,
  },
  list: {
    tags: ['trustedCarrier'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
  },
};
