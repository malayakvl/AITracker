import { FastifyInstance } from 'fastify';
import { roleMiddleware } from '../middlewares/user.middlewares';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import truckController from '../controllers/truck.controller';
import truckSchema from '../schemas/truck.schema';

export default async function truckRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    {
      schema: truckSchema.findAll,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    truckController.findAll,
  );
  fastify.get(
    '/count',
    {
      schema: truckSchema.count,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    truckController.count,
  );
  fastify.get(
    '/list',
    {
      schema: truckSchema.list,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    truckController.list,
  );
  fastify.post('/', truckController.create);
  fastify.delete(
    '/:id',
    {
      schema: truckSchema.delete,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    truckController.delete,
  );
  fastify.get(
    '/:id',
    {
      schema: truckSchema.getOne,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    truckController.findOne,
  );
  fastify.put(
    '/:id',
    {
      schema: truckSchema.update,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    truckController.update,
  );
}
