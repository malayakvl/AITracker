import { Static, Type } from '@sinclair/typebox';
import { baseParamsSchema, baseQuerySchema } from './base/base.schema';

const loadCommentsCreateSchema = Type.Object({
  loadId: Type.Number(),
  comment: Type.String(),
});

const loadCommentsUpdateSchema = Type.Pick(loadCommentsCreateSchema, ['comment']);

export const loadCommentsGetAllQuerySchema = Type.Intersect([baseQuerySchema]);

export type LoadCommentsCreateType = Static<typeof loadCommentsCreateSchema>;
export type LoadCommentsUpdateType = Static<typeof loadCommentsUpdateSchema>;
export type LoadCommentsGetAllQueryType = Static<typeof loadCommentsGetAllQuerySchema>;

const trustedCarrierParams = Type.Object({
  trustedCarrierExternalId: Type.String(),
});

const trustedCarrierWithIdParams = Type.Object({
  id: Type.Number(),
  trustedCarrierExternalId: Type.String(),
});

export const loadCommentsSchema = {
  create(isPublic = false) {
    return {
      tags: ['loadComments'],
      ...(!isPublic && {
        headers: Type.Object({
          Authorization: Type.String({ description: 'Bearer Token' }),
        }),
      }),
      ...(isPublic && { params: trustedCarrierParams }),
      body: loadCommentsCreateSchema,
    };
  },
  update(isPublic = false) {
    return {
      tags: ['loadComments'],
      ...(!isPublic && {
        headers: Type.Object({
          Authorization: Type.String({ description: 'Bearer Token' }),
        }),
      }),
      params: isPublic ? trustedCarrierWithIdParams : baseParamsSchema,
      body: loadCommentsUpdateSchema,
    };
  },
  findOne(isPublic = false) {
    return {
      tags: ['loadComments'],
      ...(!isPublic && {
        headers: Type.Object({
          Authorization: Type.String({ description: 'Bearer Token' }),
        }),
      }),
      params: isPublic ? trustedCarrierWithIdParams : baseParamsSchema,
    };
  },
  delete(isPublic = false) {
    return {
      tags: ['loadComments'],
      ...(!isPublic && {
        headers: Type.Object({
          Authorization: Type.String({ description: 'Bearer Token' }),
        }),
      }),
      params: isPublic ? trustedCarrierWithIdParams : baseParamsSchema,
    };
  },
};
