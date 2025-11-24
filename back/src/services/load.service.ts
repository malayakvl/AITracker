import { v4 as uuidv4 } from 'uuid';
import { DB } from '../storages/db.storage';
import Load from '../models/load.model';
import { ICrudService, Request } from './abstract/crud.service.interfaces';
import { LoadCreateType, LoadGetAllQueryType } from '../schemas/load.schema';
import loadDao from '../dao/load.dao';
import userDao from '../dao/user.dao';
import trustedCarrierDao from '../dao/trustedCarrier.dao';
import { LOAD_STATUS_GROUPS, LOAD_STATUSES } from '../constant/statuses.const';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import { IReqUser } from '../shared/global.interface';
import { ILoadGetAllQueryTypeInternal } from './load.service.interfaces';
import loadStatusLogsDao from '../dao/loadStatusLogs.dao';
import { TRUCK_TYPES_GROUPS } from '../constant/truckTypes.const';
import { Includeable, Op } from 'sequelize';
import { NotFound } from 'http-errors';
import { ERRORS } from '../constant/errors.const';
import emailUtil from '../utils/email.util';
import { ITrustedCarrier } from '../models/trustedCarrier.model.interfaces';

class LoadService implements ICrudService<LoadCreateType, Load> {
  private normalizeItems<T extends string>(groups: Record<T, string[]>, item?: T | T[]): string[] | undefined {
    if (!item) return undefined;
    if (Array.isArray(item)) {
      return item.filter((el) => el in groups).flatMap((el) => groups[el]);
    }
    if (item in groups) return groups[item];
    return [item];
  }

  private countByGroups(
    data: { [key: string]: any; count: number }[],
    groups: Record<string, string[]>,
    key: string,
  ): Record<string, number> {
    const groupCounts: Record<string, number> = {};

    for (const item of data) {
      const parameter = item[key as keyof typeof item] as string;
      const count = item.count;

      for (const [groupKey, groupValue] of Object.entries(groups)) {
        if (groupValue.includes(parameter)) {
          groupCounts[groupKey] = (groupCounts[groupKey] || 0) + count;
        }
      }
    }

    return groupCounts;
  }

  private handleQueryParams({
    params,
    user,
    trustedCarrier,
    isPrivate = false,
  }: {
    params: LoadGetAllQueryType;
    user?: IReqUser;
    trustedCarrier?: ITrustedCarrier;
    isPrivate?: boolean;
  }): ILoadGetAllQueryTypeInternal {
    const { status, truckType, ...restFilters } = params.filters || {};

    const filters: ILoadGetAllQueryTypeInternal['filters'] = {
      ...restFilters,
      ...(status && { status: this.normalizeItems(LOAD_STATUS_GROUPS, status) }),
      ...(truckType && { truckType: this.normalizeItems(TRUCK_TYPES_GROUPS, truckType) }),
      ...(trustedCarrier && { trustedCarrierId: trustedCarrier.id }),
      ...(isPrivate &&
        user && {
          ...(user.roles.includes(ROLES_PERMISSIONS.BROKER) && { brokerId: user.id }),
          ...(user.roles.includes(ROLES_PERMISSIONS.SUPER_ADMIN) && { brokerId: { [Op.ne]: null } }),
          ...(user.roles.includes(ROLES_PERMISSIONS.DISPATCHER) && {
            dispatcherId: {
              [Op.in]: [user.id, ...(user.dispatchers || [])],
            },
          }),
        }),
    };

    return {
      ...params,
      filters,
    };
  }

  async sendEmailsToTrustedCarriers({
    loadId,
    trustedCarriers,
    user,
    generatedLoadId,
  }: {
    loadId: number;
    trustedCarriers: number[];
    user: IReqUser;
    generatedLoadId: string;
  }) {
    const broker = await userDao.findOneById(user.id);
    const brokerCompany = broker?.company.name;
    const brokerName = broker?.firstName + ' ' + broker?.lastName;

    const carriers = await trustedCarrierDao.findAllByIds(trustedCarriers);

    carriers.map(async (carrier) => {
      const link = `${carrier.externalId}/loads/${loadId}`;
      await emailUtil.sendPropositionEmail({
        to: carrier.email,
        generatedLoadId,
        brokerCompany,
        link,
        brokerName,
      });
    });
  }

  private createLoadId(data: LoadCreateType) {
    const date = new Date();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const year = date.getFullYear();
    const unique = uuidv4().slice(0, 6);

    return data.pickUpPolitical + data.deliveryPolitical + month + day + year + '-' + unique.toUpperCase();
  }

  async create({ data, user }: Request.Create<LoadCreateType>): Promise<Load> {
    const trx = await DB.transaction();
    try {
      const { trustedCarriers, ...loadData } = data;
      const loadId = this.createLoadId(data);
      if (user?.roles.includes(ROLES_PERMISSIONS.BROKER)) loadData.status = LOAD_STATUSES.AVAILABLE;
      if ([ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN].some((role) => user?.roles.includes(role)))
        loadData.status = LOAD_STATUSES.ACCEPTED;

      const load = await loadDao.create({ ...loadData, loadId }, trx);
      await loadStatusLogsDao.create(
        {
          loadId: load.id,
          status: load.status,
        },
        trx,
      );
      if (user?.roles.includes(ROLES_PERMISSIONS.BROKER) && trustedCarriers && trustedCarriers.length) {
        this.sendEmailsToTrustedCarriers({ loadId: load.id, trustedCarriers, user, generatedLoadId: loadId }).catch((error) => {
          throw new Error(error.message);
        });
      }

      if (user?.roles.includes(ROLES_PERMISSIONS.BROKER)) {
        const godCarriers = await trustedCarrierDao.findAllGodCarriers(trx);
        if (godCarriers && godCarriers.length) {
          const godCarriersIds = godCarriers.map((el) => el.id!);
          this.sendEmailsToTrustedCarriers({ loadId: load.id, trustedCarriers: godCarriersIds, user, generatedLoadId: loadId }).catch(
            (error) => {
              throw new Error(error.message);
            },
          );
        }
      }

      await trx.commit();
      return load;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async getAll(params: LoadGetAllQueryType, user: IReqUser) {
    const queryParams = this.handleQueryParams({ params, user, isPrivate: true });
    const include: Includeable[] = [];

    if (user.roles.includes(ROLES_PERMISSIONS.BROKER)) {
      include.push({
        association: 'orders',
        attributes: ['id'],
        where: {
          brokerId: user.id,
          isArchived: false,
        },
        required: false,
      });
    }

    if (user.roles.includes(ROLES_PERMISSIONS.ADMIN)) {
      include.push({
        association: 'dispatcher',
        attributes: ['id'],
        where: {
          companyId: user.companyId,
        },
        required: true,
      });
    }

    if (user.roles.includes(ROLES_PERMISSIONS.SUPER_ADMIN)) {
      include.push({
        association: 'orders',
        attributes: ['id'],
        required: false,
        paranoid: false,
      });
      include.push({
        association: 'driver',
        attributes: ['firstName', 'lastName'],
        required: false,
      });
    }

    return loadDao.findAndCountAll(queryParams, include);
  }

  update(_data: Request.Update<Load>): Promise<{}> {
    throw new Error('Method not implemented.');
  }

  async getOneByIdForPublic(id: number, trustedCarrier: ITrustedCarrier): Promise<Load | null> {
    const params = {
      ...(!trustedCarrier.isGod && { brokerId: trustedCarrier.brokerId }),
    };
    const include = [
      {
        association: 'orders',
        attributes: ['id', 'cost', 'comment', 'trustedCarrierId'],
        where: {
          trustedCarrierId: trustedCarrier.id,
        },
        required: false,
      },
    ];
    const load = await loadDao.findOneByWhere({ id, ...params }, { include });
    if (!load || (load.dispatcherId && load.driverId)) throw new NotFound(ERRORS.NOT_FOUND);

    return load;
  }

  async findAllForPublic(params: LoadGetAllQueryType, trustedCarrier: ITrustedCarrier): Promise<Load | null> {
    const queryParams = this.handleQueryParams({ params });
    queryParams.filters = {
      ...queryParams.filters,
      brokerId: trustedCarrier.brokerId,
      trustedCarrierId: trustedCarrier.id,
      dispatcherId: { [Op.is]: null },
      driverId: { [Op.is]: null },
    };

    return loadDao.findAndCountAll(queryParams);
  }

  async getOneById(id: number, user: IReqUser, isPrivate: boolean = true): Promise<Load | null> {
    const params = {
      ...(user.roles.includes(ROLES_PERMISSIONS.BROKER) && { brokerId: user.id }),
      ...(isPrivate && {
        ...(user.roles.includes(ROLES_PERMISSIONS.DISPATCHER) && {
          dispatcherId: {
            [Op.in]: [user.id, ...(user.dispatchers || [])],
          },
        }),
      }),
    };
    const load = await loadDao.findOneByWhere({ id, ...params });
    if (!load) throw new NotFound(ERRORS.NOT_FOUND);

    return load;
  }

  delete(id: number, user: IReqUser): Promise<number> {
    const params = {
      id,
      ...(user.roles.includes(ROLES_PERMISSIONS.BROKER) && { brokerId: user.id }),
      ...(user.roles.includes(ROLES_PERMISSIONS.DISPATCHER) && {
        dispatcherId: {
          [Op.in]: [user.id, ...(user.dispatchers || [])],
        },
      }),
    };

    return loadDao.delete(params);
  }

  async findAllForLoadBoard(params: LoadGetAllQueryType, user: IReqUser) {
    const queryParams = this.handleQueryParams({ params, user });
    queryParams.filters = {
      ...queryParams.filters,
      status: [LOAD_STATUSES.AVAILABLE],
      brokerId: { [Op.not]: null } as Record<string, object>,
    };
    const include = [
      {
        association: 'orders',
        attributes: ['id', 'cost', 'comment'],
        where: {
          ...(user.roles.includes(ROLES_PERMISSIONS.BROKER) && { brokerId: user.id }),
          ...(user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
          ...(user.roles.includes(ROLES_PERMISSIONS.DISPATCHER) && {
            dispatcherId: {
              [Op.or]: [{ [Op.in]: [user.id, ...(user.dispatchers || [])] }, { [Op.is]: null }],
            },
            trustedCarrierId: { [Op.is]: null },
          }),
        },
        required: false,
      },
      ...([ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN].some((role) => user?.roles.includes(role))
        ? [
            {
              association: 'broker',
              attributes: ['companyId'],
              required: true,
              include: [
                {
                  association: 'company',
                  where: { isBlock: false },
                  attributes: [],
                },
              ],
            },
          ]
        : []),
    ];

    return loadDao.findAndCountAll(queryParams, include);
  }

  async countGroupedByParameter({
    params,
    user,
    trustedCarrier,
    isPrivate = true,
  }: {
    params: LoadGetAllQueryType;
    user?: IReqUser;
    trustedCarrier?: ITrustedCarrier;
    isPrivate?: boolean;
  }): Promise<Record<string, number>> {
    const queryParams = this.handleQueryParams({ params, user, trustedCarrier, isPrivate });
    const key = queryParams.filters?.status ? 'status' : queryParams.filters?.truckType ? 'truckType' : '';
    const include: Includeable[] = [];
    if (!queryParams.filters) queryParams.filters = {};

    if (!isPrivate) {
      queryParams.filters.status = [LOAD_STATUSES.AVAILABLE];
      queryParams.filters.brokerId = { [Op.not]: null } as Record<string, object>;

      if ([ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.ADMIN].some((role) => user?.roles.includes(role))) {
        include.push({
          association: 'broker',
          attributes: [],
          required: true,
          include: [
            {
              association: 'company',
              where: { isBlock: false },
              attributes: [],
            },
          ],
        });
      }
    }

    if (isPrivate) {
      if (user?.roles.includes(ROLES_PERMISSIONS.ADMIN)) {
        include.push({
          association: 'dispatcher',
          attributes: [],
          where: {
            companyId: user.companyId,
          },
          required: true,
        });
      }
    }

    const data = await loadDao.countGroupedByParameter(queryParams, include, key);

    let group: Record<string, string[]> = {};
    switch (key) {
      case 'status':
        group = LOAD_STATUS_GROUPS;
        break;
      case 'truckType':
        group = TRUCK_TYPES_GROUPS;
        break;
    }

    return this.countByGroups(data, group, key);
  }
}

export default new LoadService();
