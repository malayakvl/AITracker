import { FastifyInstance } from 'fastify';
import loadStatusLogsController from '../controllers/loadStatusLogs.controller';
import { loadStatusLogsSchema } from '../schemas/loadStatusLogs.schema';

export async function loadStatusLogsPublicRoutes(fastify: FastifyInstance) {
  fastify.post('/', { schema: loadStatusLogsSchema.create }, loadStatusLogsController.createForPublic);
}
