import { Static, Type } from '@sinclair/typebox';

export const baseQuerySchema = Type.Object({
  page: Type.Number({ pattern: '^[0-9]+$' }),
  rowsPerPage: Type.Number(Type.String({ pattern: '^[0-9]+$' })),
  sortBy: Type.Optional(Type.String()),
  sortType: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
  search: Type.Optional(Type.String()),
  filters: Type.Optional(Type.Object({})),
});

export const baseParamsSchema = Type.Object({
  id: Type.Number({ pattern: '^[0-9]+$' }),
});

export type QuerySchema = Static<typeof baseQuerySchema>;
export type ParamsSchemaType = Static<typeof baseParamsSchema>;
