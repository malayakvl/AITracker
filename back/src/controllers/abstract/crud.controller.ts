import { FastifyReply, FastifyRequest } from 'fastify';
import { ICrudService, Request } from '../../services/abstract/crud.service.interfaces';
import { ParamsSchemaType } from '../../schemas/base/base.schema';
import { ICrudSerializer } from '../../serializer/crud.serializer.interfaces';

export default abstract class CrudController<TSchemaCreate extends {}, TSchemaUpdate extends {}> {
  protected readonly service: ICrudService;
  protected readonly serializer?: ICrudSerializer;

  protected constructor(service: ICrudService) {
    this.service = service;
  }

  findAll = async (req: FastifyRequest<{ Querystring: Request.Query }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const user = req.user;
    const { rows, count } = await this.service.getAll(query, user);
    reply.send(this.serializer ? { rows: await this.serializer?.serializeAll(rows), count: count } : { rows, count });
  };

  findOne = async (req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply): Promise<void> => {
    const { id } = req.params;
    const user = req.user;
    const results = await this.service.getOneById(id, user);
    reply.send(results);
  };

  delete = async (req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply): Promise<void> => {
    const id = req.params.id;
    const user = req.user;
    const results = await this.service.delete(id, user);
    reply.send(results);
  };

  create = async (req: FastifyRequest<{ Body: TSchemaCreate }>, reply: FastifyReply): Promise<void> => {
    const data = req.body as TSchemaCreate;
    const files = req.customFiles;
    const user = req.user;
    const result = await this.service.create({ data, user, files });
    reply.send(result);
  };

  update = async (
    req: FastifyRequest<{
      Params: ParamsSchemaType;
      Body: TSchemaUpdate;
    }>,
    reply: FastifyReply,
  ): Promise<void> => {
    const user = req.user;
    const id = req.params.id;
    const files = req.customFiles;
    const data = req.body as TSchemaUpdate;
    const results = await this.service.update({ id, data, user, files });
    reply.send(results);
  };
}
