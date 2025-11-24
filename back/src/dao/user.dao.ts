import User from '../models/user.model';
import { Includeable, Op, Transaction, WhereOptions } from 'sequelize';
import { IUser, IUserCreationalAttributes } from '../models/user.model.interfaces';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import { LOAD_STATUS_GROUP_KEYS, LOAD_STATUS_GROUPS } from '../constant/statuses.const';
import { GetAvailableDriversParamsType } from 'src/schemas/user.schema';
import { BaseDao } from './abstract/base.dao';
import { IUserListQueryInternal } from '../services/user.service.interfaces';

class UserDao extends BaseDao<User, IUser> {
  constructor() {
    super(User);
  }

  async findOneById(id: number, transaction?: Transaction): Promise<User | null> {
    return User.scope(['defaultScope', 'oneByID']).findOne({
      where: { id },
      ...(transaction && { transaction }),
    });
  }

  async findOneByEmail(email: string, transaction?: Transaction): Promise<User | null> {
    return User.scope(['defaultScope', 'one']).findOne({
      where: { email },
      ...(transaction && { transaction }),
    });
  }

  async findOneByPhone(phone: string, transaction?: Transaction): Promise<User | null> {
    return User.scope(['defaultScope', 'one']).findOne({
      where: { phone },
      ...(transaction && { transaction }),
    });
  }

  async create(data: IUserCreationalAttributes, transaction?: Transaction): Promise<User> {
    return User.create(data, { ...(transaction && { transaction }) });
  }

  async update(data: Partial<IUser>, id: number, transaction?: Transaction): Promise<[number]> {
    return User.update(data, { where: { id }, ...(transaction && { transaction }) });
  }

  async deleteByWhere(where: WhereOptions<IUser>, transaction?: Transaction): Promise<number> {
    return User.destroy({
      where,
      ...(transaction && { transaction }),
    });
  }

  async findOneByWhere(where: WhereOptions<IUser>, transaction?: Transaction): Promise<User | null> {
    return User.scope(['defaultScope', 'one']).findOne({
      where,
      ...(transaction && { transaction }),
    });
  }

  async list(query: IUserListQueryInternal, transaction?: Transaction): Promise<Pick<User, 'id' | 'firstName' | 'lastName'>[]> {
    let where: WhereOptions<IUser> = {};
    let include: Includeable[] = [];
    const processed = this.processFilters(query);
    where = { ...where, ...processed.where };
    include = processed.include;

    return User.scope(['defaultScope', 'list']).findAll({
      where,
      include,
      ...(transaction && { transaction }),
    });
  }

  async findAllAvailableDrivers(
    query: GetAvailableDriversParamsType,
    dispatcherId?: number,
    companyId?: number,
    transaction?: Transaction,
  ): Promise<User[]> {
    const forbiddenStatuses = [
      ...LOAD_STATUS_GROUPS[LOAD_STATUS_GROUP_KEYS.WAITING],
      ...LOAD_STATUS_GROUPS[LOAD_STATUS_GROUP_KEYS.IN_TRANSIT],
    ];
    const include = [
      {
        association: 'roles',
        attributes: [],
        through: { attributes: [] },
        where: { name: ROLES_PERMISSIONS.DRIVER },
        required: true,
      },
      {
        association: 'loadsAsDriver',
        attributes: [],
        required: false,
        where: {
          status: { [Op.in]: forbiddenStatuses },
        },
      },
      {
        association: 'truck',
        attributes: ['truckType', 'model', 'yearOfIssue'],
        ...(query.truckType && { where: { truckType: query.truckType } }),
      },
      ...(dispatcherId
        ? [
            {
              association: 'dispatcherArr',
              attributes: [],
              through: {
                attributes: [],
                where: { dispatcherId },
              },
              required: true,
            },
          ]
        : []),
    ];

    return User.scope(['defaultScope', 'one']).findAll({
      where: {
        '$loadsAsDriver.id$': null,
        ...(companyId && { companyId }),
      },
      attributes: ['id', 'firstName', 'lastName', 'avatar'],
      include,
      ...(transaction && { transaction }),
    });
  }
}

export default new UserDao();
