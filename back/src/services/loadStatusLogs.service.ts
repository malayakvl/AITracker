import { ITrustedCarrier } from '../models/trustedCarrier.model.interfaces';
import { LoadStatusLogsCreateType } from '../schemas/loadStatusLogs.schema';
import { DB } from '../storages/db.storage';
import loadDao from '../dao/load.dao';
import { ERRORS } from '../constant/errors.const';
import loadStatusLogsDao from '../dao/loadStatusLogs.dao';
import { LOAD_STATUSES } from '../constant/statuses.const';

class LoadStatusLogsService {
  async createForPublic(data: LoadStatusLogsCreateType, trustedCarrier: ITrustedCarrier) {
    const trx = await DB.transaction();
    try {
      if (data.status === LOAD_STATUSES.AVAILABLE) throw new Error(ERRORS.INSUFFICIENT_PERMISSIONS);
      const load = await loadDao.findOneByWhere({ id: data.loadId, trustedCarrierId: trustedCarrier.id }, { transaction: trx });
      if (!load) throw new Error(ERRORS.NOT_FOUND);
      const statusLog = await loadStatusLogsDao.create(data, trx);
      await loadDao.update({ status: data.status }, data.loadId, trx);
      await trx.commit();
      return statusLog;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }
}

export default new LoadStatusLogsService();
