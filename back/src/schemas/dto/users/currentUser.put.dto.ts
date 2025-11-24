import { Static, Type } from '@sinclair/typebox';

export const UpdateCurrentUserBody = Type.Object({
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String(),
  phone: Type.String(),
  company: Type.String(),
});

export type UpdateCurrentUserBodyType = Static<typeof UpdateCurrentUserBody>;
