import { FastifyReply, FastifyRequest } from 'fastify';
import CrudController from './abstract/crud.controller';
import truckService from '../services/truck.service';
import { TruckCountQueryType, TruckCreateType, TruckUpdateType } from '../schemas/truck.schema';

class TruckController extends CrudController<TruckCreateType, TruckUpdateType> {
  constructor() {
    super(truckService);
  }

  count = async (req: FastifyRequest<{ Querystring: TruckCountQueryType }>, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    const user = req.user;
    const result = await truckService.countByType(query, user);
    reply.send(result);
  };

  list = async (req: FastifyRequest, reply: FastifyReply): Promise<void> => {
    const query = req.query;
    console.log(query);
    const user = req.user;
    const results = await truckService.list(user);
    reply.send(results);
  };
}

export default new TruckController();
