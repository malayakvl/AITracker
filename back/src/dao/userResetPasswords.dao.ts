import { Transaction, WhereOptions } from 'sequelize';
import UserResetPasswords from '../models/userResetPasswords.model';
import { IUserResetPasswords, IUserResetPasswordsCreationAttributes } from '../models/userResetPasswords.model.interfaces';

class UserResetPasswordDao {
  async create(data: IUserResetPasswordsCreationAttributes, transaction?: Transaction): Promise<UserResetPasswords> {
    return UserResetPasswords.create(data, { ...(transaction && { transaction }) });
  }

  async findByToken(token: string, transaction?: Transaction): Promise<UserResetPasswords | null> {
    return UserResetPasswords.findOne({ where: { token }, ...(transaction && { transaction }) });
  }

  async delete(params: { id: number }, transaction?: Transaction): Promise<number> {
    const where: WhereOptions<IUserResetPasswords> = {};
    Object.entries(params).forEach(([key, value]) => {
      if (!(key in UserResetPasswords.getAttributes())) return;
      (where as any)[key] = value;
    });
    return await UserResetPasswords.destroy({ where, ...(transaction && { transaction }) });
  }
}

export default new UserResetPasswordDao();
