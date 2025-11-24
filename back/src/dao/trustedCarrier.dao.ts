import { Op, Order, Transaction, WhereOptions } from 'sequelize';
import TrustedCarrier from '../models/trustedCarrier.model';
import { ITrustedCarrier, ITrustedCarrierCreationalAttributes } from '../models/trustedCarrier.model.interfaces';
import { ITrustedCarrierGetAllQueryInternal } from '../services/trustedCarrier.service.interfaces';

class TrustedCarrierDao {
  async create(data: ITrustedCarrierCreationalAttributes, transaction?: Transaction): Promise<TrustedCarrier> {
    return TrustedCarrier.create(data, { ...(transaction && { transaction }) });
  }

  async update(
    data: Partial<ITrustedCarrierCreationalAttributes>,
    where: WhereOptions<ITrustedCarrier>,
    transaction?: Transaction,
  ): Promise<[number]> {
    return TrustedCarrier.update(data, { where, ...(transaction && { transaction }) });
  }

  async deleteByWhere(where: WhereOptions<ITrustedCarrier>, transaction?: Transaction): Promise<number> {
    return TrustedCarrier.destroy({
      where,
      ...(transaction && { transaction }),
    });
  }

  async findOneByWhere(where: WhereOptions<ITrustedCarrier>, transaction?: Transaction): Promise<TrustedCarrier | null> {
    return TrustedCarrier.scope(['defaultScope', 'one']).findOne({
      where,
      ...(transaction && { transaction }),
    });
  }

  async findAllByIds(ids: number[], transaction?: Transaction): Promise<TrustedCarrier[]> {
    return TrustedCarrier.scope(['defaultScope', 'one']).findAll({
      where: {
        id: { [Op.in]: ids },
      },
      ...(transaction && { transaction }),
    });
  }

  async findAndCountAll(
    { page = 1, rowsPerPage = 10, sortBy, sortType, search, filters }: ITrustedCarrierGetAllQueryInternal,
    transaction?: Transaction,
  ): Promise<{ rows: TrustedCarrier[]; count: number }> {
    const order: Order = [];
    const where: WhereOptions<ITrustedCarrier> = {};

    if (sortBy && sortType) {
      order.push([sortBy, sortType]);
    } else {
      order.push(['createdAt', 'DESC']);
    }

    if (search) where.email = { [Op.like]: `%${search}%` };

    Object.entries(filters).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      if (key in TrustedCarrier.getAttributes()) (where as any)[key] = value;
    });

    return TrustedCarrier.findAndCountAll({
      where,
      offset: (page - 1) * rowsPerPage,
      limit: rowsPerPage,
      order,
      distinct: true,
      ...(transaction && { transaction }),
    });
  }

  async list(brokerId: number, transaction?: Transaction): Promise<Partial<Pick<TrustedCarrier, 'id' | 'email'>>[]> {
    return TrustedCarrier.scope(['list']).findAll({
      where: { brokerId },
      ...(transaction && { transaction }),
    });
  }

  async findAllGodCarriers(transaction?: Transaction): Promise<Partial<Pick<TrustedCarrier, 'id' | 'email'>>[]> {
    return TrustedCarrier.scope(['list']).findAll({
      where: { isGod: true },
      ...(transaction && { transaction }),
    });
  }
}

export default new TrustedCarrierDao();
