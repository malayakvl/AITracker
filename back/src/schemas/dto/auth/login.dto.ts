import { Static, Type } from '@sinclair/typebox';

export const LoginSchemaBody = Type.Object({
  email: Type.String({ format: 'email' }),
  password: Type.String({ minLength: 1 }),
});

export const LoginSchemaResponse = Type.Object({
  accessToken: Type.String(),
});

export type LoginDtoType = Static<typeof LoginSchemaBody>;
export type LoginResponseType = Static<typeof LoginSchemaResponse>;
