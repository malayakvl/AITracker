import { FastifyInstance } from 'fastify';
import userController from '../controllers/user.controller';
import { schemas } from '../schemas/endpoints';
import userSchema from '../schemas/user.schema';
import { roleMiddleware } from '../middlewares/user.middlewares';
import { ROLES_PERMISSIONS } from '../constant/roles.const';

export default async function userRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    {
      schema: userSchema.findAll,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    userController.findAll,
  );
  fastify.get(
    '/count',
    {
      schema: userSchema.findAll,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    userController.count,
  );
  fastify.get(
    '/list',
    {
      schema: userSchema.list,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    userController.list,
  );
  fastify.post('/', userController.create);
  fastify.delete(
    '/:id',
    {
      schema: userSchema.delete,
      preHandler: [roleMiddleware([ROLES_PERMISSIONS.ADMIN])],
    },
    userController.delete,
  );
  fastify.get('/:id', userController.findOne);
  fastify.put('/:id', userController.update);
  fastify.get('/current-user', { schema: schemas.users.getCurrentUser }, userController.getCurrentUser);
  fastify.put('/current-user', { schema: schemas.users.putCurrentUser }, userController.updateCurrentUser);
  fastify.get('/drivers/available', userController.getAvailableDrivers);
}
