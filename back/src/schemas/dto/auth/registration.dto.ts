import { Static, Type } from '@sinclair/typebox';

export const RegistrationSchemaBody = Type.Object({
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String({ format: 'email' }),
  phone: Type.String({ minLength: 10 }),
  password: Type.String({ minLength: 1 }),
  mcNumber: Type.Optional(Type.String({ minLength: 1 })),
  company: Type.String({ minLength: 1 }),
  role: Type.String({ minLength: 1 }),
});

export const RegistrationSchemaResponse = Type.Object({
  success: Type.Boolean(),
});

export type RegistrationDtoType = Static<typeof RegistrationSchemaBody>;
export type RegistrationResponseType = Static<typeof RegistrationSchemaResponse>;
