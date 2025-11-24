import { Static, Type } from '@sinclair/typebox';

export const GetCurrentUserResponse = Type.Object({
  id: Type.Number(),
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String(),
  phone: Type.String(),
  avatar: Type.String(),
  roles: Type.Array(
    Type.Object({
      name: Type.String(),
    }),
  ),
  company: Type.Object({
    id: Type.Number(),
    name: Type.String(),
  }),
});

export type GetCurrentUserResponseType = Static<typeof GetCurrentUserResponse>;
