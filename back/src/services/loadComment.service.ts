import { Request, Response } from './abstract/crud.service.interfaces';
import { IReqUser } from 'src/shared/global.interface';
import { BadRequest, Forbidden } from 'http-errors';
import { ERRORS } from '../constant/errors.const';
import { DB } from '../storages/db.storage';
import { LoadCommentsCreateType, LoadCommentsGetAllQueryType, LoadCommentsUpdateType } from '../schemas/loadComments.schema';
import LoadComment from '../models/loadComment.model';
import loadCommentDao from '../dao/loadComment.dao';
import loadDao from '../dao/load.dao';
import { ILoadCommentGetAllQueryInternal } from './loadComment.service.interfaces';
import { ITrustedCarrier } from '../models/trustedCarrier.model.interfaces';
import { ILoadComment, ILoadCommentCreationalAttributes } from '../models/loadComment.model.interfaces';
import { WhereOptions } from 'sequelize';
import { ILoad } from '../models/load.model.interfaces';

class LoadCommentService {
  async create({
    data,
    user,
    trustedCarrier,
  }: Request.Create<LoadCommentsCreateType> & { trustedCarrier?: ITrustedCarrier }): Promise<LoadComment> {
    const trx = await DB.transaction();
    try {
      const load = await loadDao.findOneByWhere({ id: data.loadId, trustedCarrierId: trustedCarrier?.id }, { transaction: trx });
      if (!load) throw new Forbidden(ERRORS.INSUFFICIENT_PERMISSIONS);
      const payload: ILoadCommentCreationalAttributes = {
        loadId: data.loadId,
        comment: data.comment,
        userId: user ? user.id : null,
        trustedCarrierId: trustedCarrier ? trustedCarrier.id! : null,
      };
      const comment = await loadCommentDao.create(payload, trx);
      await trx.commit();
      return comment;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async update({
    data,
    id,
    user,
    trustedCarrier,
  }: Request.Update<LoadCommentsUpdateType> & {
    trustedCarrier?: ITrustedCarrier;
  }): Promise<LoadComment | null> {
    const trx = await DB.transaction();
    try {
      const where: WhereOptions<ILoadComment> = {
        id,
      };
      if (trustedCarrier) {
        where.trustedCarrierId = trustedCarrier.id;
        where.userId = null;
      }
      if (user) {
        where.userId = user.id;
        where.trustedCarrierId = null;
      }
      const existingLoadComment = await loadCommentDao.findOneByWhere(where, trx);
      if (!existingLoadComment) throw new BadRequest(ERRORS.NOT_FOUND);
      await loadCommentDao.update(data, where, trx);
      const loadComment = await loadCommentDao.findOneByWhere(where, trx);
      await trx.commit();
      return loadComment;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async getOneById({
    id,
    user,
    trustedCarrier,
  }: {
    id: number;
    user?: IReqUser;
    trustedCarrier?: ITrustedCarrier;
  }): Promise<LoadComment | null> {
    const where: WhereOptions<ILoadComment> = {
      id,
    };
    if (trustedCarrier) {
      where.trustedCarrierId = trustedCarrier.id;
      where.userId = null;
    }
    if (user) {
      where.userId = user.id;
      where.trustedCarrierId = null;
    }
    return loadCommentDao.findOneByWhere(where);
  }

  async delete({ id, user, trustedCarrier }: { id: number; user?: IReqUser; trustedCarrier?: ITrustedCarrier }): Promise<number> {
    const where: WhereOptions<ILoadComment> = {
      id,
    };
    if (trustedCarrier) {
      where.trustedCarrierId = trustedCarrier.id;
      where.userId = null;
    }
    if (user) {
      where.userId = user.id;
      where.trustedCarrierId = null;
    }
    return loadCommentDao.deleteByWhere(where);
  }

  private handleQueryParams({ query, loadId }: { query: LoadCommentsGetAllQueryType; loadId: number }): ILoadCommentGetAllQueryInternal {
    const filters: ILoadCommentGetAllQueryInternal['filters'] = {
      loadId,
    };

    return {
      ...query,
      filters,
    };
  }

  async getAll({
    loadId,
    query,
    user,
    trustedCarrier,
  }: {
    query: Request.Query;
    loadId: number;
    user?: IReqUser;
    trustedCarrier?: ITrustedCarrier;
  }): Promise<Response.RowsAndCount<LoadComment>> {
    const where: WhereOptions<ILoad> = {
      id: loadId,
    };
    if (trustedCarrier) {
      where.trustedCarrierId = trustedCarrier.id;
    }
    if (user) {
      where.brokerId = user.id;
    }
    const load = await loadDao.findOneByWhere(where);
    if (!load) throw new Forbidden(ERRORS.INSUFFICIENT_PERMISSIONS);
    const queryParams = this.handleQueryParams({ query, loadId });
    return loadCommentDao.findAndCountAll(queryParams);
  }
}

export default new LoadCommentService();
