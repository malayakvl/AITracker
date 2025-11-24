import { FastifyInstance } from 'fastify';
import loadController from '../controllers/load.controller';
import { loadSchema } from '../schemas/load.schema';
import { roleMiddleware } from '../middlewares/user.middlewares';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import { checkTeamLeadHook } from '../hooks/checkTeamLead.hook';

export async function loadPublicRoutes(fastify: FastifyInstance) {
  fastify.get('/', { schema: loadSchema.findAll(true) }, loadController.findAllForPublic);
  fastify.get('/:id/comments', { schema: loadSchema.findAllLoadComments(true) }, loadController.findAllLoadComments);
  fastify.get('/count', { schema: loadSchema.findAll(true) }, loadController.count);
  fastify.get('/:id', loadController.findOneForPublic);
}

export async function loadPrivateRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    {
      preHandler: [checkTeamLeadHook],
      schema: loadSchema.findAll(),
    },
    loadController.findAll,
  );
  fastify.post(
    '/',
    {
      schema: loadSchema.create,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN, ROLES_PERMISSIONS.BROKER])],
    },
    loadController.create,
  );
  fastify.delete(
    '/:id',
    { preHandler: [checkTeamLeadHook, roleMiddleware([ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN, ROLES_PERMISSIONS.BROKER])] },
    loadController.delete,
  );
  fastify.put(
    '/:id',
    { preHandler: [roleMiddleware([ROLES_PERMISSIONS.DRIVER, ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN])] },
    loadController.update,
  );
  fastify.get(
    '/count',
    {
      schema: loadSchema.findAll(),
    },
    loadController.count,
  );
  fastify.get('/:id', { preHandler: [checkTeamLeadHook] }, loadController.findOne);
  fastify.get(
    '/load-board',
    {
      schema: loadSchema.findAll(),
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN, ROLES_PERMISSIONS.SUPER_ADMIN])],
    },
    loadController.findAllForLoadBoard,
  );
  fastify.get(
    '/load-board/count',
    {
      schema: loadSchema.findAll(),
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER, ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN])],
    },
    loadController.countForLoadBoard,
  );
  fastify.get(
    '/load-board/:id',
    { preHandler: [roleMiddleware([ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN])] },
    loadController.findOneForLoadBoard,
  );
  fastify.get(
    '/:id/comments',
    {
      schema: loadSchema.findAllLoadComments(),
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    loadController.findAllLoadComments,
  );
}
