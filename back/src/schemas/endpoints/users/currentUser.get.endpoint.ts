import httpStatus from 'http-status';
import { FastifySchema } from 'fastify';
import { GetCurrentUserResponse } from '../../dto/users';

export const GetCurrentUserEndpoint: FastifySchema = {
  tags: ['Users'],
  response: {
    200: {
      description: httpStatus['200_MESSAGE'],
      content: {
        'application/json': {
          schema: GetCurrentUserResponse,
        },
      },
    },
  },
};
