import { RegistrationSchemaBody, RegistrationSchemaResponse } from '../../dto/auth';
import httpStatus from 'http-status';
import { FastifySchema } from 'fastify';

export const registrationEndpoint: FastifySchema = {
  body: RegistrationSchemaBody,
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
          schema: RegistrationSchemaResponse,
        },
      },
    },
  },
};
