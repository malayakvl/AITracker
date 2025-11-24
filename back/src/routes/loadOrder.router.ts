import { FastifyInstance } from 'fastify';
import loadOrderController from '../controllers/loadOrder.controller';
import { roleMiddleware } from '../middlewares/user.middlewares';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import loadOrderSchema from '../schemas/loadOrder.schema';

export async function loadOrderPublicRoutes(fastify: FastifyInstance) {
  fastify.post('/', loadOrderController.createPublic);
  fastify.delete('/:id', loadOrderController.deleteForPublic);
}

export async function loadOrderPrivateRoutes(fastify: FastifyInstance) {
  fastify.post(
    '/',
    {
      // schema:,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN])],
    },
    loadOrderController.create,
  );
  fastify.get(
    '/:id',
    {
      // schema:,
      preHandler: [
        roleMiddleware([ROLES_PERMISSIONS.BROKER, ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN, ROLES_PERMISSIONS.SUPER_ADMIN]),
      ],
    },
    loadOrderController.getAllByLoadId,
  );
  fastify.get(
    '/:id/all',
    {
      schema: loadOrderSchema.getAllAndCoundByLoadId,
      preHandler: [
        roleMiddleware([ROLES_PERMISSIONS.BROKER, ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN, ROLES_PERMISSIONS.SUPER_ADMIN]),
      ],
    },
    loadOrderController.findAndCountAll,
  );
  fastify.delete(
    '/:id',
    {
      // schema:,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER, ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN])],
    },
    loadOrderController.delete,
  );
  fastify.post(
    '/:id/approve',
    {
      // schema:,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    loadOrderController.approveOrder,
  );

  fastify.post(
    '/:id/archived',
    {
      // schema:,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    loadOrderController.archived,
  );
}
