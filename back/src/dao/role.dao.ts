import { Transaction } from 'sequelize';
import Role from '../models/role.model';

class RoleDao {
  async findByName(name: string, transaction?: Transaction): Promise<Role | null> {
    return Role.findOne({
      where: { name },
      ...(transaction && { transaction }),
    });
  }
}

export default new RoleDao();
