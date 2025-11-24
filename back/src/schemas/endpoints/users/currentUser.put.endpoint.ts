import httpStatus from 'http-status';
import { FastifySchema } from 'fastify';
import { GetCurrentUserResponse, UpdateCurrentUserBody } from '../../dto/users';

export const PutCurrentUserEndpoint: FastifySchema = {
  tags: ['Users'],
  consumes: ['multipart/form-data'],
  security: [{ bearerAuth: [] }],
  body: {
    ...UpdateCurrentUserBody,
    properties: {
      ...UpdateCurrentUserBody.properties,
      avatar: { type: 'string', format: 'binary', contentMediaType: 'image/*' },
    },
  },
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
