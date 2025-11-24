import loadOrderService from '../services/loadOrder.service';
import { FastifyReply, FastifyRequest } from 'fastify';
import { ParamsSchemaType } from '../schemas/base/base.schema';
import { LoadOrderSchemaType } from '../schemas/loadOrder.schema';
import loadSerializer from '../serializer/loadOrder.serializer';
import { Request } from 'src/services/abstract/crud.service.interfaces';

class LoadOrderController {
  public async getAllByLoadId(req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply) {
    const { id } = req.params;
    const user = req.user;
    const loadOrder = await loadOrderService.getAllByLoadId(id, user);
    const serializeLoadOrders = await loadSerializer.serializeLoadOrders(loadOrder);
    reply.send(serializeLoadOrders);
  }

  public async findAndCountAll(req: FastifyRequest<{ Params: ParamsSchemaType; Querystring: Request.Query }>, reply: FastifyReply) {
    const { id } = req.params;
    const query = req.query;
    const { count, rows } = await loadOrderService.findAndCountAll(query, id);
    const serializeLoadOrders = { count, rows: await loadSerializer.serializeLoadOrders(rows) };
    reply.send(serializeLoadOrders);
  }

  public async delete(req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply) {
    const { id } = req.params;
    const user = req.user;
    const res = await loadOrderService.delete(id, user);
    reply.send(res);
  }

  public async deleteForPublic(req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply) {
    const { id } = req.params;
    const trustedCarrier = req.trustedCarrier;
    const res = await loadOrderService.deleteForPublic(id, trustedCarrier);
    reply.send(res);
  }

  public async create(req: FastifyRequest<{ Body: LoadOrderSchemaType }>, reply: FastifyReply) {
    const data = req.body;
    const user = req.user;
    const res = await loadOrderService.create({ data: { ...data, companyId: user.companyId } });
    reply.send(res);
  }

  public async createPublic(req: FastifyRequest<{ Body: LoadOrderSchemaType }>, reply: FastifyReply) {
    const data = req.body;
    const trustedCarrier = req.trustedCarrier;
    const res = await loadOrderService.create({ data: { ...data, trustedCarrierId: trustedCarrier.id } });
    reply.send(res);
  }

  public async approveOrder(req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply) {
    const { id } = req.params;
    const user = req.user;
    const files = req.customFiles;
    const res = await loadOrderService.approveOrder({ id, user, files });
    reply.send(res);
  }

  public async archived(req: FastifyRequest<{ Params: ParamsSchemaType }>, reply: FastifyReply) {
    const { id } = req.params;
    const user = req.user;
    const res = await loadOrderService.archived(id, user);
    reply.send(res);
  }
}

export default new LoadOrderController();
