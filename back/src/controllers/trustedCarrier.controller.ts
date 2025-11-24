import CrudController from './abstract/crud.controller';
import trustedCarrierService from '../services/trustedCarrier.service';
import { TrustedCarrierCreateType, TrustedCarrierUpdateType } from '../schemas/trustedCarrier.schema';
import { FastifyReply, FastifyRequest } from 'fastify';

class TrustedCarrierController extends CrudController<TrustedCarrierCreateType, TrustedCarrierUpdateType> {
  constructor() {
    super(trustedCarrierService);
  }

  async list(req: FastifyRequest, replay: FastifyReply): Promise<void> {
    const user = req.user;
    const result = await trustedCarrierService.list(user);

    replay.send(result);
  }
}

export default new TrustedCarrierController();
