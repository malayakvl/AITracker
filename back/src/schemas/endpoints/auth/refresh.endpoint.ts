import httpStatus from 'http-status';
import { FastifySchema } from 'fastify';
import { RefreshSchemaResponse } from '../../dto/auth';

export const refreshEndpoint: FastifySchema = {
  response: {
    200: {
      description: httpStatus['200_MESSAGE'],
      headers: {
        'Set-Cookie': {
          description: 'HttpOnly refreshToken cookie',
          schema: { type: 'string' },
        },
      },
      content: {
        'application/json': {
          schema: RefreshSchemaResponse,
        },
      },
    },
  },
};
