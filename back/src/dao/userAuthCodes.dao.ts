import { IUserAuthCodesCreationAttributes, IUserAuthCodesUpdateAttributes } from '../models/userAuthCodes.model.interfaces';
import UserAuthCodes from '../models/userAuthCodes.model';
import { Transaction } from 'sequelize';

class UserAuthCodesDao {
  async create(data: IUserAuthCodesCreationAttributes, transaction?: Transaction): Promise<UserAuthCodes> {
    return UserAuthCodes.create(data, { ...(transaction && { transaction }) });
  }

  async update(data: IUserAuthCodesUpdateAttributes, userId: number, transaction?: Transaction): Promise<[number]> {
    return UserAuthCodes.update(data, { where: { userId: 11 }, ...(transaction && { transaction }) });
  }

  async findByUserId(userId: number, transaction?: Transaction): Promise<UserAuthCodes | null> {
    return UserAuthCodes.findOne({ where: { userId }, ...(transaction && { transaction }) });
  }
}

export default new UserAuthCodesDao();
