import { FastifyInstance } from 'fastify';
import { loadCommentsSchema } from '../schemas/loadComments.schema';
import loadCommentController from '../controllers/loadComment.controller';

export async function loadCommentsPublicRoutes(fastify: FastifyInstance) {
  fastify.post(
    '/',
    {
      schema: loadCommentsSchema.create(true),
    },
    loadCommentController.create,
  );
}
