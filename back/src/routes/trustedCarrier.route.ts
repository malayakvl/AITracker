import { FastifyInstance } from 'fastify';
import { roleMiddleware } from '../middlewares/user.middlewares';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import trustedCarrierController from '../controllers/trustedCarrier.controller';
import { trustedCarrierSchema } from '../schemas/trustedCarrier.schema';

export default async function trustedCarrierRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    {
      schema: trustedCarrierSchema.findAll,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    trustedCarrierController.findAll,
  );
  fastify.post(
    '/',
    {
      schema: trustedCarrierSchema.create,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    trustedCarrierController.create,
  );
  fastify.get(
    '/list',
    {
      schema: trustedCarrierSchema.list,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    trustedCarrierController.list,
  );
  fastify.put(
    '/:id',
    {
      schema: trustedCarrierSchema.update,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    trustedCarrierController.update,
  );
  fastify.get(
    '/:id',
    {
      schema: trustedCarrierSchema.findOne,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    trustedCarrierController.findOne,
  );
  fastify.delete(
    '/:id',
    {
      schema: trustedCarrierSchema.delete,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.BROKER])],
    },
    trustedCarrierController.delete,
  );
}
