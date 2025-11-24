import { FastifyReply, FastifyRequest } from 'fastify';
import CrudController from './abstract/crud.controller';
import loadService from '../services/load.service';
import { FindAllLoadCommentsParamsType, LoadCreateType } from '../schemas/load.schema';
import { Request } from 'src/services/abstract/crud.service.interfaces';
import { ParamsSchemaType } from 'src/schemas/base/base.schema';
import loadSerializer from '../serializer/load.serializer';
import { ITrustedCarrier } from '../models/trustedCarrier.model.interfaces';
import { IReqUser } from '../shared/global.interface';
import loadCommentService from '../services/loadComment.service';
import { LoadCommentsGetAllQueryType } from '../schemas/loadComments.schema';

class LoadController extends CrudController<LoadCreateType, LoadCreateType> {
  constructor() {
    super(loadService);
  }

  findOne = async (req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply): Promise<void> => {
    const { id } = req.params;
    const user = req.user;
    const load = await loadService.getOneById(id, user);
    const serializerLoad = await loadSerializer.serializeLoad(load);
    reply.send(serializerLoad);
  };

  findOneForPublic = async (
    req: FastifyRequest<{ Params: ParamsSchemaType & { trustedCarrierExternalId: string } }>,
    reply: FastifyReply,
  ): Promise<void> => {
    const { id } = req.params;
    const trustedCarrier = req.trustedCarrier;
    const load = await loadService.getOneByIdForPublic(id, trustedCarrier);
    const serializerLoad = await loadSerializer.serializeLoad(load);
    reply.send(serializerLoad);
  };

  findAllForPublic = async (req: FastifyRequest<{ Querystring: Request.Query }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const trustedCarrier = req.trustedCarrier;
    const load = await loadService.findAllForPublic(query, trustedCarrier);
    const serializerLoad = await loadSerializer.serializeLoad(load);
    reply.send(serializerLoad);
  };

  findAllForLoadBoard = async (req: FastifyRequest<{ Querystring: Request.Query }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const user = req.user;
    const results = await loadService.findAllForLoadBoard(query, user);
    reply.send(results);
  };

  findOneForLoadBoard = async (req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply): Promise<void> => {
    const { id } = req.params;
    const user = req.user;
    const load = await loadService.getOneById(id, user, false);
    const serializerLoad = await loadSerializer.serializeLoad(load);
    reply.send(serializerLoad);
  };

  count = async (req: FastifyRequest<{ Querystring: Request.Query }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const user = req.user || undefined;
    const trustedCarrier = req.trustedCarrier || undefined;
    const results = await loadService.countGroupedByParameter({ params: query, user, trustedCarrier });
    reply.send(results);
  };

  countForLoadBoard = async (req: FastifyRequest<{ Querystring: Request.Query }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const user = req.user;
    const results = await loadService.countGroupedByParameter({ params: query, user, isPrivate: false });
    reply.send(results);
  };

  findAllLoadComments = async (
    req: FastifyRequest<{ Params: FindAllLoadCommentsParamsType; Querystring: LoadCommentsGetAllQueryType }>,
    reply: FastifyReply,
  ): Promise<void> => {
    const { id } = req.params;
    const query = req.query;
    const trustedCarrier = req.trustedCarrier as ITrustedCarrier | undefined;
    const user = req.user as IReqUser | undefined;
    const loadComments = await loadCommentService.getAll({ loadId: id, query, trustedCarrier, user });
    reply.send(loadComments);
  };
}

export default new LoadController();
