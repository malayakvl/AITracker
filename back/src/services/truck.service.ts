import { col, fn, Op, where, WhereOptions } from 'sequelize';
import { BadRequest } from 'http-errors';
import { ICrudService, Request, Response } from './abstract/crud.service.interfaces';
import { DB } from '../storages/db.storage';
import { ERRORS } from '../constant/errors.const';
import { IReqUser } from '../shared/global.interface';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import { TruckCountQueryType, TruckCreateType, TruckGetAllQueryType, TruckUpdateType } from '../schemas/truck.schema';
import { ITruck } from '../models/truck.model.interfaces';
import truckDao from '../dao/truck.dao';
import Truck from '../models/truck.model';
import { ITruckCountQueryInternal, ITruckGetAllQueryInternal } from './truck.service.interfaces';
import { TRUCK_TYPES, TRUCK_TYPES_GROUP_KEYS, TRUCK_TYPES_GROUPS, TruckTypesGroupKeyType } from '../constant/truckTypes.const';

class TruckService implements ICrudService<TruckCreateType, TruckUpdateType, Truck> {
  async delete(id: number, user: IReqUser): Promise<number> {
    const trx = await DB.transaction();
    const where: WhereOptions<ITruck> = {
      id,
      ...(user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
    };
    try {
      const existingTruck = await truckDao.findOneByWhere(where, trx);
      if (!existingTruck) throw new BadRequest(ERRORS.NOT_FOUND);

      const count = await truckDao.deleteByWhere(where);

      await trx.commit();
      return count;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  private handleQueryParams(_filtersParams: TruckGetAllQueryType['filters'], _user: IReqUser): ITruckGetAllQueryInternal['filters'];
  private handleQueryParams(_filtersParams: TruckCountQueryType['filters'], _user: IReqUser): ITruckCountQueryInternal['filters'];
  private handleQueryParams(
    filtersParams: TruckGetAllQueryType['filters'] | TruckCountQueryType['filters'] | undefined,
    user: IReqUser,
  ): ITruckGetAllQueryInternal['filters'] | ITruckCountQueryInternal['filters'] {
    let truckTypeFilter = {};
    let equipmentFilter = {};

    if (filtersParams?.equipment) {
      equipmentFilter = {
        equipment: where(fn('JSON_CONTAINS', col('equipment'), JSON.stringify(filtersParams.equipment)), 1),
      };
    }

    if (filtersParams && 'truckType' in filtersParams && filtersParams.truckType) {
      truckTypeFilter =
        filtersParams.truckType === 'all'
          ? { truckType: { [Op.in]: Object.values(TRUCK_TYPES) } }
          : { truckType: { [Op.in]: TRUCK_TYPES_GROUPS[filtersParams.truckType] } };
    }

    return {
      ...(filtersParams ?? {}),
      ...truckTypeFilter,
      ...equipmentFilter,
      ...(user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
    };
  }

  private mapTruckCountsToGroups(rows: { truckType: string; count: number }[]): Record<TruckTypesGroupKeyType, number> {
    const result = Object.values(TRUCK_TYPES_GROUP_KEYS).reduce(
      (acc, key) => ({ ...acc, [key]: 0 }),
      {} as Record<TruckTypesGroupKeyType, number>,
    );

    for (const row of rows) {
      const { truckType, count } = row;

      for (const [groupKey, values] of Object.entries(TRUCK_TYPES_GROUPS)) {
        if (values.includes(truckType as any)) {
          result[groupKey as TruckTypesGroupKeyType] += count;
        }
      }
    }

    return result;
  }

  async countByType(query: TruckCountQueryType, user: IReqUser): Promise<Record<string, number>> {
    const filters = this.handleQueryParams(query.filters, user);
    const counts = await truckDao.countGroupedByParameter({ ...query, filters }, 'truckType');
    return this.mapTruckCountsToGroups(counts);
  }

  async getAll(query: TruckGetAllQueryType, user: IReqUser): Promise<Response.RowsAndCount<Truck>> {
    const filters = this.handleQueryParams(query.filters, user);
    return truckDao.findAndCountAll({ ...query, filters });
  }

  async create({ data, user }: Request.Create<TruckCreateType>): Promise<Truck> {
    const trx = await DB.transaction();
    try {
      const existingTruck = await truckDao.findOneByWhere({ truckNumber: data.truckNumber }, trx);
      if (existingTruck) throw new BadRequest(ERRORS.ALREADY_EXIST);
      const truck = await truckDao.create({ ...data, companyId: user?.companyId! }, trx);
      await trx.commit();
      return truck;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async getOneById(id: number, user?: IReqUser): Promise<Truck | null> {
    const where: WhereOptions = {
      id,
      ...(user && { companyId: user.companyId }),
    };
    return truckDao.findOneByWhere(where);
  }

  async update({ data, id, user }: Request.Update<TruckUpdateType>): Promise<Truck | null> {
    const trx = await DB.transaction();
    const where: WhereOptions<ITruck> = {
      id,
      ...(user && user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
    };
    try {
      const existingTruck = await truckDao.findOneByWhere(where, trx);
      if (!existingTruck) throw new BadRequest(ERRORS.NOT_FOUND);
      await truckDao.update(data, { id }, trx);
      await trx.commit();
      return this.getOneById(id, user);
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async list(user: IReqUser): Promise<Pick<Truck, 'id' | 'truckNumber'>[]> {
    const where = {
      ...(user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
      driverId: null,
    };
    return truckDao.list(where);
  }
}

export default new TruckService();
