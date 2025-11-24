import { FastifyReply, FastifyRequest } from 'fastify';
import loadStatusLogsService from '../services/loadStatusLogs.service';
import { LoadStatusLogsCreateType } from '../schemas/loadStatusLogs.schema';

class LoadStatusLogsController {
  async createForPublic(req: FastifyRequest<{ Body: LoadStatusLogsCreateType }>, reply: FastifyReply): Promise<void> {
    const data = req.body;
    const trustedCarrier = req.trustedCarrier;
    const loadStatusLog = await loadStatusLogsService.createForPublic(data, trustedCarrier);
    reply.send(loadStatusLog);
  }
}

export default new LoadStatusLogsController();
