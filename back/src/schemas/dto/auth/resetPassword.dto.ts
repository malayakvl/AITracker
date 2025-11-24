import { Static, Type } from '@sinclair/typebox';

export const ResetPasswordSchemaBody = Type.Object({
  token: Type.String(),
  newPassword: Type.String(),
});

export const ResetPasswordSchemaResponse = Type.Object({
  success: Type.Boolean(),
});

export type ResetPasswordDtoType = Static<typeof ResetPasswordSchemaBody>;
export type ResetPasswordResponseType = Static<typeof ResetPasswordSchemaResponse>;
