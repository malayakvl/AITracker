import { Static, Type } from '@sinclair/typebox';
import { baseParamsSchema, baseQuerySchema } from './base/base.schema';
import { TRUCK_TYPES, TRUCK_TYPES_GROUP_KEYS } from '../constant/truckTypes.const';

const truckTypeSchema = Type.Union(Object.values(TRUCK_TYPES).map((t) => Type.Literal(t)));
const truckTypeGroupSchema = Type.Union(Object.values(TRUCK_TYPES_GROUP_KEYS).map((t) => Type.Literal(t)));

export const truckCreateSchema = Type.Object({
  truckNumber: Type.String({ maxLength: 255 }),
  truckVin: Type.String({ maxLength: 255 }),
  trailerNumber: Type.String({ maxLength: 255 }),
  trailerVin: Type.String({ maxLength: 255 }),
  yearOfIssue: Type.String(),
  make: Type.String({ maxLength: 255 }),
  model: Type.String({ maxLength: 255 }),
  weight: Type.Number(),
  notes: Type.String(),
  truckType: truckTypeSchema,
  trailerLength: Type.Integer(),
  equipment: Type.Array(Type.String()),
});

export const truckUpdateSchema = Type.Partial(truckCreateSchema);

export const truckGetAllQuerySchema = Type.Intersect([
  baseQuerySchema,
  Type.Object(
    {
      filters: Type.Optional(
        Type.Object(
          {
            truckType: Type.Optional(truckTypeGroupSchema),
            equipment: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
]);

export const truckCountQuerySchema = Type.Object(
  {
    search: Type.Optional(Type.String()),
    filters: Type.Optional(
      Type.Object(
        {
          equipment: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
);

export type TruckCreateType = Static<typeof truckCreateSchema>;
export type TruckUpdateType = Static<typeof truckUpdateSchema>;
export type TruckGetAllQueryType = Static<typeof truckGetAllQuerySchema>;
export type TruckCountQueryType = Static<typeof truckCountQuerySchema>;

export default {
  findAll: {
    tags: ['Trucks'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    querystring: truckGetAllQuerySchema,
  },
  list: {
    tags: ['Trucks'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
  },
  count: {
    tags: ['Trucks'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    querystring: truckCountQuerySchema,
  },
  delete: {
    tags: ['Trucks'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    params: baseParamsSchema,
  },
  getOne: {
    tags: ['Trucks'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    params: baseParamsSchema,
  },
  create: {
    tags: ['Trucks'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    body: truckCreateSchema,
  },
  update: {
    tags: ['Trucks'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    body: truckUpdateSchema,
  },
};
