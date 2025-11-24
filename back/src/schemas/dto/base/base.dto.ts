import { Static, Type } from '@sinclair/typebox';

const ParamsSchema = Type.Object({
  id: Type.Number(),
});

export type ParamsType = Static<typeof ParamsSchema>;
