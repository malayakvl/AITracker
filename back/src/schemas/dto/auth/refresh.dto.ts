import { Static, Type } from '@sinclair/typebox';

export const RefreshSchemaResponse = Type.Object({
  token: Type.String(),
});

export type RefreshResponseType = Static<typeof RefreshSchemaResponse>;
