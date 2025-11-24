import { FastifyReply, FastifyRequest } from 'fastify';
import { LoadCommentsCreateType } from '../schemas/loadComments.schema';
import loadCommentService from '../services/loadComment.service';
import { IReqUser } from '../shared/global.interface';
import { ITrustedCarrier } from '../models/trustedCarrier.model.interfaces';
import { ParamsSchemaType } from '../schemas/base/base.schema';

class LoadCommentController {
  async create(req: FastifyRequest<{ Body: LoadCommentsCreateType }>, reply: FastifyReply): Promise<void> {
    const data = req.body;
    const trustedCarrier = req.trustedCarrier as ITrustedCarrier | undefined;
    const user = req.user as IReqUser | undefined;
    const loadComment = await loadCommentService.create({ data, trustedCarrier, user });
    reply.send(loadComment);
  }

  async update(req: FastifyRequest<{ Body: LoadCommentsCreateType; Params: ParamsSchemaType }>, reply: FastifyReply): Promise<void> {
    const data = req.body;
    const trustedCarrier = req.trustedCarrier as ITrustedCarrier | undefined;
    const user = req.user as IReqUser | undefined;
    const { id } = req.params;
    const loadComment = await loadCommentService.update({ data, id, trustedCarrier, user });
    reply.send(loadComment);
  }

  async getOneById(req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply): Promise<void> {
    const trustedCarrier = req.trustedCarrier as ITrustedCarrier | undefined;
    const user = req.user as IReqUser | undefined;
    const { id } = req.params;
    const loadComment = await loadCommentService.getOneById({ id, trustedCarrier, user });
    reply.send(loadComment);
  }

  async delete(req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply): Promise<void> {
    const trustedCarrier = req.trustedCarrier as ITrustedCarrier | undefined;
    const user = req.user as IReqUser | undefined;
    const { id } = req.params;
    const loadComment = await loadCommentService.delete({ id, trustedCarrier, user });
    reply.send(loadComment);
  }
}

export default new LoadCommentController();
