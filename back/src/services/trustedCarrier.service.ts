import { ICrudService, Request, Response } from './abstract/crud.service.interfaces';
import TrustedCarrier from '../models/trustedCarrier.model';
import { IReqUser } from 'src/shared/global.interface';
import { TrustedCarrierCreateType, TrustedCarrierGetAllQueryType, TrustedCarrierUpdateType } from '../schemas/trustedCarrier.schema';
import trustedCarrierDao from '../dao/trustedCarrier.dao';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import { ITrustedCarrierGetAllQueryInternal } from './trustedCarrier.service.interfaces';
import { randomBytes } from 'node:crypto';
import { BadRequest } from 'http-errors';
import { ERRORS } from '../constant/errors.const';
import { DB } from '../storages/db.storage';

class TrustedCarrierService implements ICrudService<TrustedCarrierCreateType, TrustedCarrierUpdateType, TrustedCarrier> {
  private generateExternalId(length = 12): string {
    return Buffer.from(randomBytes(length))
      .toString('base64')
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, length);
  }

  private handleQueryParams(params: TrustedCarrierGetAllQueryType, user: IReqUser): ITrustedCarrierGetAllQueryInternal {
    const filters: ITrustedCarrierGetAllQueryInternal['filters'] = {
      ...(user.roles.includes(ROLES_PERMISSIONS.BROKER) && { brokerId: user.id }),
    };

    return {
      ...params,
      filters,
    };
  }

  async create({ data, user }: Request.Create<TrustedCarrierCreateType>): Promise<TrustedCarrier> {
    const trx = await DB.transaction();
    try {
      const existingTrustedCarrier =
        (await trustedCarrierDao.findOneByWhere({ email: data.email, brokerId: user?.id }, trx)) ||
        (await trustedCarrierDao.findOneByWhere({ phone: data.phone, brokerId: user?.id }, trx));
      if (existingTrustedCarrier) throw new BadRequest(ERRORS.ALREADY_REGISTERED);
      const trustedCarrier = await trustedCarrierDao.create(
        {
          ...data,
          brokerId: user!.id,
          externalId: this.generateExternalId(),
        },
        trx,
      );
      await trx.commit();
      return trustedCarrier;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async update({ data, id, user }: Request.Update<TrustedCarrierUpdateType>): Promise<TrustedCarrier | null> {
    const trx = await DB.transaction();
    try {
      const existingTrustedCarrier = await trustedCarrierDao.findOneByWhere({ id, brokerId: user!.id }, trx);
      if (!existingTrustedCarrier) throw new BadRequest(ERRORS.NOT_FOUND);
      await trustedCarrierDao.update(data, { id, brokerId: user!.id }, trx);
      const trustedCarrier = await trustedCarrierDao.findOneByWhere(
        {
          id,
          brokerId: user!.id,
        },
        trx,
      );
      await trx.commit();
      return trustedCarrier;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async getOneById(id: number, user: IReqUser): Promise<TrustedCarrier | null> {
    return trustedCarrierDao.findOneByWhere({
      id,
      brokerId: user.id,
    });
  }

  async delete(id: number, user: IReqUser): Promise<number> {
    return trustedCarrierDao.deleteByWhere({
      id,
      brokerId: user.id,
    });
  }

  async getAll(query: Request.Query, user: IReqUser): Promise<Response.RowsAndCount<TrustedCarrier>> {
    const queryParams = this.handleQueryParams(query, user);
    return trustedCarrierDao.findAndCountAll(queryParams);
  }

  async list(user: IReqUser): Promise<Partial<Pick<TrustedCarrier, 'id' | 'email'>>[]> {
    return trustedCarrierDao.list(user.id);
  }
}

export default new TrustedCarrierService();
