import { Transaction } from 'sequelize';
import { IUserRole, IUserRoleCreationalAttributes } from '../models/userRole.model.interfaces';
import UserRole from '../models/userRole.model';

class UserRoleDao {
  async create(data: IUserRoleCreationalAttributes, transaction?: Transaction): Promise<IUserRole | null> {
    return UserRole.create(data, { ...(transaction && { transaction }) });
  }
}

export default new UserRoleDao();
