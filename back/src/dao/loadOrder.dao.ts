import LoadOrder from '../models/loadOrder.model';
import { Transaction, WhereOptions } from 'sequelize';
import { ILoadOrder, ILoadOrderCreationAttributes, ILoadOrderUpdateAttributes } from '../models/loadOrder.model.interfaces';
import { BaseDao } from '../dao/abstract/base.dao';

class LoadOrderDao extends BaseDao<LoadOrder, ILoadOrder> {
  constructor() {
    super(LoadOrder);
  }

  async getAll(where: WhereOptions<ILoadOrder>, transaction?: Transaction) {
    return LoadOrder.findAll({
      where,
      include: [
        {
          association: 'dispatcher',
          attributes: ['id', 'firstName', 'lastName', 'phone', 'avatar'],
        },
        { association: 'company', attributes: ['id', 'name', 'mcNumber'] },
        { association: 'load', attributes: ['id', 'loadId'] },
        {
          association: 'driver',
          attributes: ['id', 'firstName', 'lastName', 'avatar'],
          include: [{ association: 'truck', attributes: ['id', 'truckType', 'truckNumber'] }],
        },
        { association: 'trustedCarrie', attributes: ['id', 'firstName', 'lastName', 'phone', 'companyName'] },
      ],
      ...(transaction && { transaction }),
    });
  }

  create(data: ILoadOrderCreationAttributes, transaction?: Transaction): Promise<LoadOrder> {
    return LoadOrder.create(data, { ...(transaction && { transaction }) });
  }

  async upsert(
    data: ILoadOrderCreationAttributes & { deletedAt: Date | null },
    transaction?: Transaction,
  ): Promise<[LoadOrder, boolean | null]> {
    return LoadOrder.upsert(data, { ...(transaction && { transaction }) });
  }

  async update(data: ILoadOrderUpdateAttributes, where: WhereOptions<ILoadOrder>, transaction?: Transaction): Promise<[number]> {
    return LoadOrder.update(data, {
      where,
      ...(transaction && { transaction }),
    });
  }

  async findOneByWhere(where: WhereOptions<ILoadOrder>, transaction?: Transaction): Promise<LoadOrder | null> {
    return LoadOrder.findOne({
      where,
      ...(transaction && { transaction }),
    });
  }

  async deleteByWhere(where: WhereOptions<ILoadOrder>, transaction?: Transaction): Promise<number> {
    return LoadOrder.destroy({
      where,
      ...(transaction && { transaction }),
    });
  }

  async setIsArchived(where: WhereOptions<ILoadOrder>, transaction?: Transaction): Promise<[number]> {
    return LoadOrder.update(
      {
        isArchived: true,
      },
      {
        where,
        ...(transaction && { transaction }),
      },
    );
  }
}

export default new LoadOrderDao();
