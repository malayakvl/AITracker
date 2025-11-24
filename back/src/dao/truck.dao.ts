import { Transaction, WhereOptions } from 'sequelize';
import { BaseDao } from './abstract/base.dao';
import Truck from '../models/truck.model';
import { ITruck, ITruckCreationalAttributes } from '../models/truck.model.interfaces';

class TruckDao extends BaseDao<Truck, ITruck> {
  constructor() {
    super(Truck);
  }

  async findOneById(id: number, transaction?: Transaction): Promise<Truck | null> {
    return Truck.scope(['defaultScope', 'one']).findOne({
      where: { id },
      ...(transaction && { transaction }),
    });
  }

  async create(data: ITruckCreationalAttributes, transaction?: Transaction): Promise<Truck> {
    return Truck.create(data, { ...(transaction && { transaction }) });
  }

  async update(data: Partial<ITruck>, where: WhereOptions<ITruck>, transaction?: Transaction): Promise<[number]> {
    return Truck.update(data, { where, ...(transaction && { transaction }) });
  }

  async deleteByWhere(where: WhereOptions<ITruck>, transaction?: Transaction): Promise<number> {
    return Truck.destroy({
      where,
      ...(transaction && { transaction }),
    });
  }

  async findOneByWhere(where: WhereOptions<ITruck>, transaction?: Transaction): Promise<Truck | null> {
    return Truck.scope(['defaultScope', 'one']).findOne({
      where,
      ...(transaction && { transaction }),
    });
  }

  async list(where: WhereOptions<ITruck>, transaction?: Transaction): Promise<Pick<Truck, 'id' | 'truckNumber'>[]> {
    return Truck.scope(['defaultScope', 'list']).findAll({
      where,
      ...(transaction && { transaction }),
    });
  }
}

export default new TruckDao();
