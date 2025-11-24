import { ResetPasswordSchemaBody, ResetPasswordSchemaResponse } from '../../dto/auth';
import httpStatus from 'http-status';
import { FastifySchema } from 'fastify';

export const resetPasswordEndpoint: FastifySchema = {
  body: ResetPasswordSchemaBody,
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
          schema: ResetPasswordSchemaResponse,
        },
      },
    },
  },
};
