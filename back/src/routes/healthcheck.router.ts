import { FastifyInstance } from 'fastify';
import healthcheckController from '../controllers/healthcheck.controller';

export default async function healthCheckRoutes(fastify: FastifyInstance) {
  fastify.get('/healthcheck', healthcheckController.check);
}
