import { col, fn, Includeable, ModelStatic, Op, Order, Transaction, WhereOptions } from 'sequelize';
import { Model } from 'sequelize-typescript';
import { QuerySchema } from '../../schemas/base/base.schema';

export abstract class BaseDao<T extends Model, TAttributes extends {}> {
  model: ModelStatic<T>;

  protected constructor(model: ModelStatic<T>) {
    this.model = model;
  }

  protected processFilters(filters: Record<string, any>): { where: WhereOptions<TAttributes>; include: Includeable[] } {
    const where: WhereOptions<TAttributes> = {};
    const include: Includeable[] = [];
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
      if (key in this.model.getAttributes()) (where as any)[key] = value;

      if (key.includes('.')) {
        const path = key.split('.');
        include.push(this.buildNestedInclude(this.model, path, value));
      }
    });

    return { where, include };
  }

  async countGroupedByParameter(
    { filters, search }: Pick<QuerySchema, 'search' | 'filters'>,
    key: string,
    transaction?: Transaction,
  ): Promise<any> {
    let where: WhereOptions<TAttributes> = {};
    let include: Includeable[] = [];
    const searchConditions: Record<string, any> = {};
    let attributes: any[] = [];
    let group: string[] = [];

    if (filters) {
      const processed = this.processFilters(filters);
      where = { ...where, ...processed.where };
      include = processed.include;
    }

    if (key.includes('.') && filters) {
      const path = key.split('.');

      if (!(path[0] in this.model.associations)) {
        throw new Error(`Association ${path[0]} not found in model ${this.model.name}`);
      }

      const nestedInclude = this.buildNestedInclude(this.model, path, undefined);
      include.push(nestedInclude);

      attributes = [
        [col(`${key}`), key],
        [fn('COUNT', col(`${this.model.name}.id`)), 'count'],
      ];

      group = [key];
    } else {
      if (!(key in this.model.getAttributes())) {
        throw new Error(`Attribute ${key} not found in model ${this.model.name}`);
      }

      attributes = [key, [fn('COUNT', col(`${this.model.name}.id`)), 'count']];

      group = [key];
    }

    if (search) {
      ['name', 'email', 'mcNumber'].forEach((column) => {
        if (column in this.model.getAttributes()) {
          searchConditions[column] = { [Op.like]: `%${search}%` };
        }
      });
    }

    return this.model.findAll({
      attributes,
      where: { ...where, ...searchConditions },
      include,
      group,
      raw: true,
      ...(transaction && { transaction }),
    });
  }

  protected applyFilterGte(key: string, value: string, where: WhereOptions<TAttributes>) {
    const column = key.replace('_gte', '');
    if (!(column in this.model.getAttributes())) return;
    (where as any)[column] = { [Op.gte]: new Date(value) };
  }

  protected applyFilterLte(key: string, value: string, where: WhereOptions<TAttributes>) {
    const column = key.replace('_lte', '');
    if (!(column in this.model.getAttributes())) return;
    (where as any)[column] = { [Op.lte]: new Date(value) };
  }

  protected applyFilterBetween(key: string, value: string[], where: WhereOptions<TAttributes>) {
    const column = key.replace('_between', '');
    if (!(column in this.model.getAttributes())) return;
    const [start, end] = value;
    (where as any)[column] = { [Op.between]: [new Date(start), new Date(end)] };
  }

  protected buildNestedInclude(model: ModelStatic<T>, path: string[], value?: any): Includeable {
    const [association, ...rest] = path;

    if (!(association in model.associations)) {
      throw new Error(`Association "${association}" not found in ${model.name}`);
    }

    const assoc = model.associations[association];
    const targetModel = assoc.target as ModelStatic<T>;

    const base: any = {
      association,
      required: true,
      attributes: [],
    };

    if (assoc.associationType === 'BelongsToMany') {
      base.through = { attributes: [] };
    }

    if (rest.length === 1) {
      const [attribute] = rest;
      if (value) base.where = { [attribute]: value };
      return base;
    }

    base.include = [this.buildNestedInclude(targetModel, rest, value)];
    return base;
  }

  async findAndCountAll(
    { page = 1, rowsPerPage = 10, sortBy, sortType, search, filters }: QuerySchema,
    transaction?: Transaction,
  ): Promise<{ rows: T[]; count: number }> {
    const order: Order = [];
    let where: WhereOptions<TAttributes> = {};
    let include: Includeable[] = [];

    if (sortBy && sortType) {
      order.push([sortBy, sortType]);
    } else {
      order.push(['createdAt', 'DESC']);
    }

    const searchConditions: Record<string, any>[] = [];

    if (search) {
      ['name', 'email', 'mcNumber'].forEach((column) => {
        if (column in this.model.getAttributes()) {
          searchConditions.push({ [column]: { [Op.like]: `%${search}%` } });
        }
      });
    }

    if (filters) {
      const processed = this.processFilters(filters);
      where = { ...where, ...processed.where };
      include = processed.include;
    }

    return this.model.scope(['defaultScope', 'all']).findAndCountAll({
      where: { ...where, ...(searchConditions.length && { [Op.or]: searchConditions }) },
      offset: (page - 1) * rowsPerPage,
      limit: rowsPerPage,
      include,
      order,
      distinct: true,
      col: include.length ? 'id' : this.model.name + '.id',
      ...(transaction && { transaction }),
    });
  }
}
