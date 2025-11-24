import { FastifyReply, FastifyRequest } from 'fastify';
import logger from '../utils/logger.util';

export function onResponse(request: FastifyRequest, reply: FastifyReply) {
  logger.info({
    msg: 'onResponse',
    request: { method: request.routeOptions.method, url: request.routeOptions.url },
    response: { status: reply.statusCode, time: Math.trunc(reply.elapsedTime) },
  });
}
