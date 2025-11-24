import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import logger from '../utils/logger.util';

export function onError(request: FastifyRequest, reply: FastifyReply, error: FastifyError) {
  logger.error(error);
  const statusCode = error.statusCode || 500;
  const errorMessage = error.message || 'Server Error';
  reply.code(statusCode).send({ message: errorMessage });
}
