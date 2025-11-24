import { Order, Transaction, WhereOptions } from 'sequelize';
import LoadComment from '../models/loadComment.model';
import { ILoadComment, ILoadCommentCreationalAttributes } from '../models/loadComment.model.interfaces';
import { ILoadCommentGetAllQueryInternal } from '../services/loadComment.service.interfaces';

class LoadCommentDao {
  async create(data: ILoadCommentCreationalAttributes, transaction?: Transaction): Promise<LoadComment> {
    return LoadComment.create(data, { ...(transaction && { transaction }) });
  }

  async update(
    data: Partial<ILoadCommentCreationalAttributes>,
    where: WhereOptions<ILoadComment>,
    transaction?: Transaction,
  ): Promise<[number]> {
    return LoadComment.update(data, { where, ...(transaction && { transaction }) });
  }

  async deleteByWhere(where: WhereOptions<ILoadComment>, transaction?: Transaction): Promise<number> {
    return LoadComment.destroy({
      where,
      ...(transaction && { transaction }),
    });
  }

  async findOneByWhere(where: WhereOptions<ILoadComment>, transaction?: Transaction): Promise<LoadComment | null> {
    return LoadComment.scope(['defaultScope', 'one']).findOne({
      where,
      ...(transaction && { transaction }),
    });
  }

  async findAndCountAll(
    { page = 1, rowsPerPage = 10, sortBy, sortType, filters }: ILoadCommentGetAllQueryInternal,
    transaction?: Transaction,
  ): Promise<{ rows: LoadComment[]; count: number }> {
    const order: Order = [];
    const where: WhereOptions<ILoadComment> = {};

    if (sortBy && sortType) {
      order.push([sortBy, sortType]);
    } else {
      order.push(['createdAt', 'DESC']);
    }

    Object.entries(filters).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      if (key in LoadComment.getAttributes()) (where as any)[key] = value;
    });

    return LoadComment.scope(['defaultScope', 'all']).findAndCountAll({
      where,
      offset: (page - 1) * rowsPerPage,
      limit: rowsPerPage,
      order,
      col: 'LoadComment.id',
      distinct: true,
      ...(transaction && { transaction }),
    });
  }
}

export default new LoadCommentDao();
