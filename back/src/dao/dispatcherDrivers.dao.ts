import { Transaction, WhereOptions } from 'sequelize';
import DispatcherDriver from '../models/dispatcherDriver.model';
import { IDispatcherDriver, IDispatcherDriverCreationalAttributes } from '../models/dispatcherDriver.model.interfaces';

class DispatcherDriversDao {
  async getDriversIdsOfDispatcher(dispatcherId: number, transaction?: Transaction): Promise<number[]> {
    const drivers = await DispatcherDriver.findAll({
      where: { dispatcherId },
      ...(transaction && { transaction }),
    });
    return drivers.map((driver) => driver.driverId);
  }

  async deleteDriversOfDispatcherByWhere(where: WhereOptions<IDispatcherDriver>, transaction?: Transaction): Promise<number> {
    return DispatcherDriver.destroy({
      where,
      ...(transaction && { transaction }),
    });
  }

  async bulkCreateDriversOfDispatcher(
    data: IDispatcherDriverCreationalAttributes[],
    transaction?: Transaction,
  ): Promise<DispatcherDriver[]> {
    return DispatcherDriver.bulkCreate(data, { ...(transaction && { transaction }) });
  }
}

export default new DispatcherDriversDao();
