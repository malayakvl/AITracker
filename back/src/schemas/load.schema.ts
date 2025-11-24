import { Static, Type } from '@sinclair/typebox';
import { LOAD_STATUS_GROUP_KEYS, LOAD_STATUSES } from '../constant/statuses.const';
import { baseParamsSchema, baseQuerySchema } from './base/base.schema';
import { TRUCK_TYPES_GROUP_KEYS } from '../constant/truckTypes.const';
import { loadCommentsGetAllQuerySchema } from './loadComments.schema';

const loadCreateSchema = Type.Object({
  status: Type.Optional(Type.Enum(LOAD_STATUSES)),
  rate: Type.Optional(Type.Number()),
  mileage: Type.Number(),
  commodity: Type.String(),
  weight: Type.Optional(Type.Number()),
  height: Type.Optional(Type.Number()),
  length: Type.Optional(Type.Number()),
  pickUpLocation: Type.String(),
  pickUpLat: Type.Number(),
  pickUpLng: Type.Number(),
  pickUpCity: Type.String(),
  pickUpPolitical: Type.String(),
  pickUpDate: Type.String({ format: 'date-time' }),
  pickUpAppointment: Type.Optional(Type.Boolean()),
  pickUpNote: Type.Optional(Type.String()),
  deliveryLocation: Type.String(),
  deliveryLat: Type.Number(),
  deliveryLng: Type.Number(),
  deliveryCity: Type.String(),
  deliveryPolitical: Type.String(),
  deliveryDate: Type.String({ format: 'date-time' }),
  deliveryAppointment: Type.Optional(Type.Boolean()),
  deliveryNote: Type.Optional(Type.String()),
  expenses: Type.Optional(Type.Number()),
  notes: Type.Optional(Type.String()),
  isAlert: Type.Optional(Type.Boolean()),
  customerFirstName: Type.Optional(Type.String()),
  customerLastName: Type.Optional(Type.String()),
  customerPhone: Type.Optional(Type.String()),
  truckType: Type.Optional(Type.String()),
  stops: Type.Optional(
    Type.Array(
      Type.Object({
        address: Type.Optional(Type.String()),
        lat: Type.Optional(Type.Number()),
        lng: Type.Optional(Type.Number()),
      }),
    ),
  ),
  brokerId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  dispatcherId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  trustedCarriers: Type.Optional(Type.Array(Type.Number())),
});

const truckTypeSchema = Type.Union([
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.ALL),
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.VAN),
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.REEFER),
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.FLATBED),
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.STEP_DECK),
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.LOWBOY),
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.CONTAINERS_INTERMODAL),
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.DUMP_HOPPER),
  Type.Literal(TRUCK_TYPES_GROUP_KEYS.POWER),
]);

const statusSchema = Type.Union([
  Type.Literal(LOAD_STATUS_GROUP_KEYS.ALL),
  Type.Literal(LOAD_STATUS_GROUP_KEYS.ALL_FINISHED),
  Type.Literal(LOAD_STATUS_GROUP_KEYS.WAITING),
  Type.Literal(LOAD_STATUS_GROUP_KEYS.IN_TRANSIT),
  Type.Literal(LOAD_STATUS_GROUP_KEYS.DELIVERED),
  Type.Literal(LOAD_STATUS_GROUP_KEYS.FINISHED),
  Type.Literal(LOAD_STATUS_GROUP_KEYS.CANCELLED),
]);

export const loadGetAllQuerySchema = Type.Intersect([
  baseQuerySchema,
  Type.Object({
    filters: Type.Optional(
      Type.Object({
        status: Type.Optional(Type.Union([statusSchema, Type.Array(statusSchema)])),
        truckType: Type.Optional(Type.Union([truckTypeSchema, Type.Array(truckTypeSchema)])),
        pickUpDate_between: Type.Optional(Type.Array(Type.String())),
        deliveryDate_between: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  }),
]);

export type LoadCreateType = Static<typeof loadCreateSchema>;
export type LoadGetAllQueryType = Static<typeof loadGetAllQuerySchema>;

const findAllLoadCommentsParams = Type.Object({
  id: Type.Number(),
});

const findAllLoadCommentForTrustedCarrierParams = Type.Object({
  id: Type.Number(),
  trustedCarrierExternalId: Type.String(),
});

export type FindAllLoadCommentsParamsType = Static<typeof findAllLoadCommentsParams>;

export const loadSchema = {
  create: {
    tags: ['loads'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    body: loadCreateSchema,
  },
  findAllLoadComments(isPublic = false) {
    return {
      tags: ['loads'],
      ...(!isPublic && {
        headers: Type.Object({
          Authorization: Type.String({ description: 'Bearer Token' }),
        }),
      }),
      params: isPublic ? findAllLoadCommentForTrustedCarrierParams : findAllLoadCommentsParams,
      querystring: loadCommentsGetAllQuerySchema,
    };
  },
  findAll(isPublic = false) {
    return {
      tags: ['loads'],
      ...(!isPublic && {
        headers: Type.Object({
          Authorization: Type.String({ description: 'Bearer Token' }),
        }),
      }),
      querystring: loadGetAllQuerySchema,
    };
  },
  delete: {
    tags: ['loads'],
    headers: Type.Object({
      Authorization: Type.String({ description: 'Bearer Token' }),
    }),
    params: baseParamsSchema,
  },
};
