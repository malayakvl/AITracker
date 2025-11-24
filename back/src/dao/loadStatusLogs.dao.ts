import { ILoadStatusesLogsCreationAttributes } from '../models/loadStatusesLogs.model.interfaces';
import LoadStatusesLogs from '../models/loadStatusesLogs.model';
import { Transaction } from 'sequelize';

class LoadStatusLogsDao {
  create(data: ILoadStatusesLogsCreationAttributes, transaction?: Transaction): Promise<LoadStatusesLogs> {
    return LoadStatusesLogs.create(data, { ...(transaction && { transaction }) });
  }
}

export default new LoadStatusLogsDao();
