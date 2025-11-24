import Load from '../models/load.model';
import { Op, Order, Transaction, WhereOptions, fn, col, Includeable, FindOptions, Attributes } from 'sequelize';
import { ILoad, ILoadCreationalAttributes } from '../models/load.model.interfaces';
import { ILoadDeleteQueryType, ILoadGetAllQueryTypeInternal } from '../services/load.service.interfaces';

class LoadDao {
  private applyFilterGte(key: string, value: string, where: WhereOptions<ILoad>) {
    const column = key.replace('_gte', '');
    if (!(column in Load.getAttributes())) return;
    (where as any)[column] = { [Op.gte]: new Date(value) };
  }

  private applyFilterLte(key: string, value: string, where: WhereOptions<ILoad>) {
    const column = key.replace('_lte', '');
    if (!(column in Load.getAttributes())) return;
    (where as any)[column] = { [Op.lte]: new Date(value) };
  }

  private applyFilterBetween(key: string, value: string[], where: WhereOptions<ILoad>) {
    const column = key.replace('_between', '');
    if (!(column in Load.getAttributes())) return;
    const [start, end] = value;
    (where as any)[column] = { [Op.between]: [new Date(start), new Date(end)] };
  }

  private processFilters(filters: Record<string, any>, where: Record<string, any>): void {
    Object.entries(filters).forEach(([key, value]) => {
      if (value === undefined || value === null) return;

      if (typeof value === 'string') {
        if (value === '') return;
        if (key.includes('_gte')) return this.applyFilterGte(key, value, where);
        if (key.includes('_lte')) return this.applyFilterLte(key, value, where);
      }

      if (Array.isArray(value)) {
        if (key.includes('_between')) return this.applyFilterBetween(key, value, where);
      }

      if (key in Load.getAttributes()) (where as any)[key] = value;
    });
  }

  async findOneByWhere(where: WhereOptions<ILoad>, options: FindOptions<Attributes<Load>> = {}): Promise<Load | null> {
    const { include, transaction } = options;

    return Load.scope(['defaultScope', 'one']).findOne({
      where,
      ...(include ? { include } : {}),
      ...(transaction ? { transaction } : {}),
    });
  }

  async create(data: ILoadCreationalAttributes, transaction?: Transaction): Promise<Load> {
    return Load.create(data, { ...(transaction && { transaction }) });
  }

  async update(data: Partial<ILoad>, id: number, transaction?: Transaction): Promise<[number]> {
    return Load.update(data, { where: { id }, ...(transaction && { transaction }) });
  }

  async findAndCountAll(
    { page = 1, rowsPerPage = 10, sortBy, sortType, filters, search }: ILoadGetAllQueryTypeInternal,
    include: Includeable[] = [],
    transaction?: Transaction,
  ): Promise<any> {
    const order: Order = [];
    const where: WhereOptions<ILoad> = {};

    if (sortBy && sortType) {
      order.push([sortBy, sortType]);
    } else {
      order.push(['createdAt', 'DESC']);
    }

    if (search) where.loadId = { [Op.like]: `%${search}%` };

    if (filters) this.processFilters(filters, where);

    return Load.findAndCountAll({
      where,
      ...(include.length && { include }),
      offset: (page - 1) * rowsPerPage,
      limit: +rowsPerPage,
      order,
      distinct: true,
      ...(transaction && { transaction }),
    });
  }

  async delete(params: ILoadDeleteQueryType, transaction?: Transaction): Promise<number> {
    const where: WhereOptions<ILoad> = {};
    Object.entries(params).forEach(([key, value]) => {
      if (!(key in Load.getAttributes())) return;
      (where as any)[key] = value;
    });
    return Load.destroy({ where, ...(transaction && { transaction }) });
  }

  async countGroupedByParameter(
    { filters }: ILoadGetAllQueryTypeInternal,
    include: Includeable[] = [],
    key: 'status' | 'truckType' | '',
    transaction?: Transaction,
  ): Promise<any> {
    const where: WhereOptions<ILoad> = {};

    if (filters) this.processFilters(filters, where);

    return Load.findAll({
      attributes: [key, [fn('COUNT', col('Load.id')), 'count']],
      where,
      ...(include.length && { include }),
      group: [key],
      raw: true,
      ...(transaction && { transaction }),
    });
  }

  async findOneForPdf(id: number, transaction?: Transaction): Promise<Load | null> {
    return Load.scope(['pdf']).findOne({
      where: { id },
      ...(transaction ? { transaction } : {}),
    });
  }
}

export default new LoadDao();
