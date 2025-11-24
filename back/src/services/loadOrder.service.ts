import { IReqUser, UploadedFileType } from '../shared/global.interface';
import loadOrderDao from '../dao/loadOrder.dao';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import { Op, Transaction, WhereOptions } from 'sequelize';
import { ILoadOrder } from '../models/loadOrder.model.interfaces';
import { LoadOrderDtoType, LoadOrderGetAllQueryType } from '../schemas/loadOrder.schema';
import loadDao from '../dao/load.dao';
import userDao from '../dao/user.dao';
import trustedCarrierDao from '../dao/trustedCarrier.dao';
import { BadRequest } from 'http-errors';
import { ERRORS } from '../constant/errors.const';
import { DB } from '../storages/db.storage';
import LoadOrder from '../models/loadOrder.model';
import loadStatusLogsDao from '../dao/loadStatusLogs.dao';
import s3Utils from '../utils/s3.utils';
import loadFileDao from '../dao/loadFile.dao';
import { LOAD_STATUSES } from '../constant/statuses.const';
import { LOAD_FILE_TYPES } from '../constant/loadFileTypes.const';
import emailUtil from '../utils/email.util';
import { ITrustedCarrier } from '../models/trustedCarrier.model.interfaces';
import { ILoadOrderGetAllQueryInternal } from 'src/services/loadOrder.service.interfaces';
import LoadInfoPdfService from '../services/loadInfoPdf.service';

class LoadOrderService {
  private async prepareEmailData(recipientEmail: string, link: string, brokerId: number, loadId: number, files?: UploadedFileType[]) {
    const broker = await userDao.findOneById(brokerId);
    if (!broker) return;

    const load = await loadDao.findOneByWhere({ id: loadId });
    if (!load) return;

    const brokerCompany = broker?.company.name;
    const brokerName = `${broker.firstName} ${broker.lastName}`;

    return {
      to: recipientEmail,
      generatedLoadId: load.loadId,
      brokerCompany,
      brokerName,
      link,
      ...(files && { files }),
    };
  }

  private handleQueryParams(params: LoadOrderGetAllQueryType): ILoadOrderGetAllQueryInternal {
    const filters: ILoadOrderGetAllQueryInternal['filters'] = {
      ...params.filters,
    };

    return {
      ...params,
      filters,
    };
  }

  async checkOderExist(data: Partial<Pick<LoadOrderDtoType, 'trustedCarrierId' | 'loadId' | 'brokerId' | 'dispatcherId'>>) {
    const existing = await loadOrderDao.findOneByWhere(data);
    if (existing) throw new Error(ERRORS.LOAD_ORDER_ALREADY_EXIST);
  }

  async sendApprovedEmailsToTrustedCarriers(trustedCarrierId: number, brokerId: number, loadId: number, files?: UploadedFileType[]) {
    const trustedCarrier = await trustedCarrierDao.findOneByWhere({ id: trustedCarrierId });
    if (!trustedCarrier) return;

    const link = `${trustedCarrier.externalId}/loads/${loadId}`;
    const res = await this.prepareEmailData(trustedCarrier.email, link, brokerId, loadId, files);
    if (res) await emailUtil.sendOrderApprovedEmail(res);
  }

  async sendApprovedEmailsToDispatcher(dispatcherId: number, brokerId: number, loadId: number, files?: UploadedFileType[]) {
    const dispatcher = await userDao.findOneById(dispatcherId);
    if (!dispatcher) return;

    const link = `loads/${loadId}`;
    const res = await this.prepareEmailData(dispatcher.email, link, brokerId, loadId, files);
    if (res) await emailUtil.sendOrderApprovedEmail(res);
  }

  async sendLostEmailsToTrustedCarriers(trustedCarriers: number[] | null, brokerId: number, loadId: number) {
    if (!trustedCarriers) return;

    const carriers = await trustedCarrierDao.findAllByIds(trustedCarriers);
    if (!carriers) return;

    carriers.map(async (carrier) => {
      const link = `${carrier.externalId}/loads`;
      const res = await this.prepareEmailData(carrier.email, link, brokerId, loadId);
      if (res) await emailUtil.sendOrderLostTrustedCarriersEmail(res);
    });
  }

  async create({ data }: { data: LoadOrderDtoType }): Promise<LoadOrder> {
    const trx = await DB.transaction();
    try {
      const { trustedCarrierId, dispatcherId, loadId, brokerId } = data;
      if (trustedCarrierId) await this.checkOderExist({ trustedCarrierId, loadId, brokerId });
      if (dispatcherId) await this.checkOderExist({ dispatcherId, loadId, brokerId });

      const [instance] = await loadOrderDao.upsert({ ...data, deletedAt: null }, trx);
      await trx.commit();

      return instance;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async getAllByLoadId(loadId: number, user: IReqUser) {
    const params: WhereOptions<ILoadOrder> = {
      loadId,
      ...(user.roles.includes(ROLES_PERMISSIONS.BROKER) && { brokerId: user.id, isArchived: false }),
      ...(user.roles.includes(ROLES_PERMISSIONS.DISPATCHER) && { dispatcherId: user.id }),
    };

    return loadOrderDao.getAll(params);
  }

  async findAndCountAll(params: LoadOrderGetAllQueryType, loadId: number) {
    const queryParams = this.handleQueryParams(params);
    queryParams.filters = {
      ...queryParams.filters,
      loadId,
    };

    return loadOrderDao.findAndCountAll(queryParams);
  }

  async delete(id: number, user: IReqUser) {
    const params: WhereOptions<ILoadOrder> = {
      id,
      ...(user.roles.includes(ROLES_PERMISSIONS.BROKER) && { brokerId: user.id }),
      ...(user.roles.includes(ROLES_PERMISSIONS.DISPATCHER) && { dispatcherId: user.id }),
    };

    return loadOrderDao.deleteByWhere(params);
  }

  async deleteForPublic(id: number, trustedCarrier: ITrustedCarrier) {
    const params: WhereOptions<ILoadOrder> = {
      id,
      trustedCarrierId: trustedCarrier.id,
    };

    return loadOrderDao.deleteByWhere(params);
  }

  async archived(id: number, user: IReqUser) {
    const params: WhereOptions<ILoadOrder> = {
      id,
      ...(user.roles.includes(ROLES_PERMISSIONS.BROKER) && { brokerId: user.id }),
    };

    return loadOrderDao.setIsArchived(params);
  }

  async approveOrder({ user, id, files }: { id: number; user: IReqUser; files?: UploadedFileType[] }): Promise<LoadOrder | null> {
    const trx: Transaction = await DB.transaction();
    try {
      const approveOrder = await loadOrderDao.findOneByWhere({ id, brokerId: user.id }, trx);
      if (!approveOrder) throw new BadRequest(ERRORS.NOT_FOUND);

      const notApproveOrders = await loadOrderDao.getAll(
        { id: { [Op.ne]: approveOrder.id }, loadId: approveOrder.loadId, brokerId: user.id },
        trx,
      );

      const lostOrderCarriers = await loadOrderDao.getAll(
        {
          id: approveOrder.id,
          loadId: approveOrder.loadId,
          brokerId: user.id,
          trustedCarrierId: { [Op.ne]: null },
        },
        trx,
      );

      await loadOrderDao.deleteByWhere(
        {
          id: notApproveOrders.map((order) => order.id),
          brokerId: user.id,
        },
        trx,
      );

      await loadDao.update(
        {
          status: LOAD_STATUSES.ACCEPTED,
          ...(approveOrder.dispatcherId && { dispatcherId: approveOrder.dispatcherId }),
          ...(approveOrder.driverId && { dispatcherId: approveOrder.driverId }),
          ...(approveOrder.trustedCarrierId && { trustedCarrierId: approveOrder.trustedCarrierId }),
          rate: approveOrder.cost,
        },
        approveOrder.loadId,
        trx,
      );

      await loadStatusLogsDao.create(
        {
          loadId: approveOrder.loadId,
          status: LOAD_STATUSES.ACCEPTED,
        },
        trx,
      );

      if (files && files.length > 0) {
        const filePath = await s3Utils.uploadFile(files[0], `loads/${id}`);

        await loadFileDao.create(
          {
            loadId: approveOrder.loadId,
            path: filePath,
            createdById: user.id,
            fileType: LOAD_FILE_TYPES.rateConfirmation,
          },
          trx,
        );
      }

      await loadOrderDao.update({ isActive: true }, { id }, trx);

      if (approveOrder.trustedCarrierId) {
        this.sendApprovedEmailsToTrustedCarriers(approveOrder.trustedCarrierId, user.id, approveOrder.loadId, files).catch((error) => {
          throw new Error(error.message);
        });
      }

      if (approveOrder.dispatcherId) {
        this.sendApprovedEmailsToDispatcher(approveOrder.dispatcherId, user.id, approveOrder.loadId, files).catch((error) => {
          throw new Error(error.message);
        });
      }
      if (lostOrderCarriers.length) {
        const carriersIds = lostOrderCarriers.map((order) => order.trustedCarrierId).filter((id): id is number => id !== null);
        this.sendLostEmailsToTrustedCarriers(carriersIds, user.id, approveOrder.loadId).catch((error) => {
          throw new Error(error.message);
        });
      }

      await trx.commit();

      new LoadInfoPdfService().createPdf(approveOrder.loadId).then();

      return approveOrder;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }
}

export default new LoadOrderService();
