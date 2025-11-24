import { FastifyInstance } from 'fastify';
import companyController from '../controllers/company.controller';
import { roleMiddleware } from '../middlewares/user.middlewares';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import companySchema from '../schemas/company.schema';

export default function companyRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    {
      schema: companySchema.getAll,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.SUPER_ADMIN])],
    },
    companyController.findAll,
  );

  fastify.get(
    '/count',
    {
      schema: companySchema.getAll,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.SUPER_ADMIN])],
    },
    companyController.count,
  );

  fastify.delete(
    '/:id',
    {
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.SUPER_ADMIN])],
    },
    companyController.delete,
  );

  fastify.put(
    '/:id',
    {
      schema: companySchema.update,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.SUPER_ADMIN])],
    },
    companyController.update,
  );
}
