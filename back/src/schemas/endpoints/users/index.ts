import { FastifySchema } from 'fastify';
import { GetCurrentUserEndpoint } from './currentUser.get.endpoint';
import { PutCurrentUserEndpoint } from './currentUser.put.endpoint';

export const UsersTagDescription = {
  name: 'Users',
  description: 'Операции, связанные с юзерами.',
};

const usersMain: FastifySchema = {
  tags: ['Users'],
};

export const usersSchemas = {
  getCurrentUser: {
    ...usersMain,
    ...GetCurrentUserEndpoint,
  },
  putCurrentUser: {
    ...usersMain,
    ...PutCurrentUserEndpoint,
  },
} as const;
