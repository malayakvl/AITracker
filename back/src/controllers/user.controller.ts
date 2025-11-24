import { FastifyReply, FastifyRequest } from 'fastify';
import userService from '../services/user.service';
import { CreateUserDtoType, GetAvailableDriversParamsType, UpdateUserDtoType, UserListQueryType } from '../schemas/user.schema';
import CrudController from './abstract/crud.controller';
import userSerializer from '../serializer/user.serializer';
import { Request } from '../services/abstract/crud.service.interfaces';

class UserController extends CrudController<CreateUserDtoType, UpdateUserDtoType> {
  serializer = userSerializer;

  constructor() {
    super(userService);
  }

  count = async (req: FastifyRequest<{ Querystring: Request.Query }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const user = req.user;
    const result = await userService.countByRole(query, user);
    reply.send(result);
  };

  list = async (req: FastifyRequest<{ Querystring: UserListQueryType }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const user = req.user;
    const results = await userService.list(query, user);
    reply.send(results);
  };

  public getCurrentUser = async (req: FastifyRequest, reply: FastifyReply) => {
    const reqUser = req.user;
    const user = await userService.getOneById(reqUser.id);
    const serializeUser = await this.serializer.serializeOne(user);
    reply.send(serializeUser);
  };

  public updateCurrentUser = async (req: FastifyRequest<{ Body: UpdateUserDtoType }>, reply: FastifyReply) => {
    const reqUser = req.user;
    const files = req.customFiles;
    const data = req.body;
    const user = await userService.update({ data, id: reqUser.id, files });
    const serializeUser = await this.serializer.serializeOne(user);
    reply.send(serializeUser);
  };

  public getAvailableDrivers = async (req: FastifyRequest<{ Querystring: GetAvailableDriversParamsType }>, reply: FastifyReply) => {
    const reqUser = req.user;
    const query = req.query;
    const users = await userService.getAvailableDrivers(reqUser, query);
    const serializeUser = await this.serializer.serializeAll(users);
    reply.send(serializeUser);
  };
}

export default new UserController();
