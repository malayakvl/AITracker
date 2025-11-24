import bcrypt from 'bcrypt';
import { Op, Transaction, WhereOptions } from 'sequelize';
import { BadRequest } from 'http-errors';
import { ICrudService, Request, Response } from './abstract/crud.service.interfaces';
import { DB } from '../storages/db.storage';
import User from '../models/user.model';
import userRoleDao from '../dao/userRole.dao';
import roleDao from '../dao/role.dao';
import userDao from '../dao/user.dao';
import {
  CreateUserDtoType,
  GetAvailableDriversParamsType,
  UpdateUserDtoType,
  UserGetAllQueryType,
  UserListQueryType,
} from '../schemas/user.schema';
import { ERRORS } from '../constant/errors.const';
import { RegistrationDtoType } from '../schemas/dto/auth';
import { IReqUser } from '../shared/global.interface';
import s3Utils from '../utils/s3.utils';
import companyDao from '../dao/company.dao';
import userAuthCodesDao from '../dao/userAuthCodes.dao';
import ms from 'ms';
import config from 'config';
import emailUtil from '../utils/email.util';
import { ROLES_PERMISSIONS } from '../constant/roles.const';
import { IUserGetAllQueryInternal, IUserListQueryInternal } from './user.service.interfaces';
import { IUser } from '../models/user.model.interfaces';
import verificationCodeUtil from '../utils/generateVerificationCode.util';
import teamLeadDispatcherDao from '../dao/teamLeadDispatcher.dao';
import dispatcherDriversDao from '../dao/dispatcherDrivers.dao';
import truckDao from '../dao/truck.dao';
import mapCountsUtil from '../utils/mapCounts.util';

const CONFIRM_EMAIL_TTL: number = parseInt(ms(config.get('auth.confirmEmailTTL')), 10) / 1000;

class UserService implements ICrudService<CreateUserDtoType | RegistrationDtoType, UpdateUserDtoType> {
  async delete(id: number, user: IReqUser): Promise<number> {
    const trx = await DB.transaction();
    const where: WhereOptions<IUser> = {
      id,
      ...(user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
    };
    try {
      const existingUser = await userDao.findOneByWhere(where, trx);
      if (!existingUser) throw new BadRequest(ERRORS.NOT_FOUND);

      const count = await userDao.deleteByWhere(where);

      await trx.commit();
      return count;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  private handleQueryParams(params: UserGetAllQueryType, user: IReqUser): IUserGetAllQueryInternal {
    const filters: IUserGetAllQueryInternal['filters'] = {
      ...params.filters,
      'roles.name':
        params.filters?.['roles.name'] === 'all'
          ? { [Op.in]: [ROLES_PERMISSIONS.ADMIN, ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.DRIVER, ROLES_PERMISSIONS.ACCOUNTANT] }
          : params.filters?.['roles.name'],
      ...(user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
      id: { [Op.ne]: user.id },
    };

    return {
      ...params,
      filters,
    };
  }

  async countByRole(query: Request.Query, user: IReqUser): Promise<Record<string, number>> {
    const queryParams = this.handleQueryParams(query, user);
    delete queryParams.filters?.['roles.name'];
    const counts = await userDao.countGroupedByParameter(queryParams, 'roles.name');
    return mapCountsUtil.count(counts, 'roles.name');
  }

  async getAll(query: Request.Query, user: IReqUser): Promise<Response.RowsAndCount<User>> {
    const queryParams = this.handleQueryParams(query, user);
    return userDao.findAndCountAll(queryParams);
  }

  async create({ data, user }: Request.Create<CreateUserDtoType | RegistrationDtoType>): Promise<User> {
    const trx = await DB.transaction();
    const { mcNumber, company, ...userData } = data;
    let userCompanyId: number | null = null;
    try {
      if (!user) {
        const isCompanyExist = await companyDao.isCompanyExist({ company, mcNumber: mcNumber ? mcNumber : null }, trx);
        if (isCompanyExist) throw new BadRequest(ERRORS.ERROR_COMPANY_ALREADY_REGISTERED);
        const userCompany = await companyDao.create({ mcNumber, name: company, isBlock: false }, trx);
        userCompanyId = userCompany.id;
      }

      const candidate = (await userDao.findOneByEmail(userData.email, trx)) || (await userDao.findOneByPhone(data.phone, trx));
      if (candidate) throw new BadRequest(ERRORS.ERROR_USER_ALREADY_REGISTERED);

      const hashPassword = await bcrypt.hash(userData.password, 10);
      const createdUser = await userDao.create(
        {
          ...userData,
          password: hashPassword,
          isConfirmedEmail: !!user,
          companyId: userCompanyId || user?.companyId!,
        },
        trx,
      );

      const isRoleExist = await roleDao.findByName(data.role, trx);
      if (!isRoleExist) throw new BadRequest(ERRORS.ERROR_ROLE_NOT_FOUND);
      await userRoleDao.create({ userId: createdUser.id, roleId: isRoleExist.id }, trx);

      if (!user) {
        const { expiresAt, code } = verificationCodeUtil.generate(CONFIRM_EMAIL_TTL);
        await userAuthCodesDao.create({ code, userId: createdUser.id, expiresAt }, trx);
        emailUtil.sendConfirmCode(createdUser.email, code).catch((error) => {
          throw new Error(error.message);
        });
      }

      if (user) {
        await this.updateUserAssignments(
          {
            userId: createdUser.id,
            dispatcherIds: 'dispatcherIds' in data ? data.dispatcherIds : [],
            driverIds: 'driverIds' in data ? data.driverIds : [],
            truckId: 'truckId' in data ? data.truckId : undefined,
          },
          trx,
        );
        emailUtil.sendCredentials(createdUser.email, data.password).catch((error) => {
          throw new Error(error.message);
        });
      }

      await trx.commit();

      return createdUser;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async getOneById(id: number, user?: IReqUser): Promise<User | null> {
    const where: WhereOptions = {
      id,
      ...(user && user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
    };
    return userDao.findOneByWhere(where);
  }

  async validateAndHashPassword(currentPassword: string, newPassword: string, hashedPassword: string): Promise<string> {
    const isMatch = await bcrypt.compare(currentPassword, hashedPassword);
    if (!isMatch) {
      throw new Error(ERRORS.ERROR_INCORRECT_PASSWORD);
    }
    return bcrypt.hash(newPassword, 10);
  }

  async update({ data, id, files, user }: Request.Update<UpdateUserDtoType>): Promise<User | null> {
    const trx: Transaction = await DB.transaction();
    const where: WhereOptions<IUser> = {
      id,
      ...(user && user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
    };
    try {
      const existingUser = await userDao.findOneByWhere(where, trx);
      if (!existingUser) throw new BadRequest(ERRORS.ERROR_USER_NOT_FOUND);

      if (data.email && existingUser.email !== data.email) {
        const candidate = await userDao.findOneByEmail(data.email, trx);
        if (candidate) throw new BadRequest(ERRORS.ERROR_USER_ALREADY_REGISTERED);
      }

      if (data.phone && existingUser.phone !== data.phone) {
        const candidate = await userDao.findOneByPhone(data.phone, trx);
        if (candidate) throw new BadRequest(ERRORS.ERROR_USER_ALREADY_REGISTERED);
      }

      const { currentPassword, dispatcherIds, driverIds, truckId, company, ...rest } = data;

      if (currentPassword?.length && data.password?.length) {
        rest.password = await this.validateAndHashPassword(currentPassword, data.password, existingUser.password);
      }

      let avatar = existingUser.avatar;

      if (files) {
        const newAvatarFile = files.find((f) => f.fieldname === 'avatar' && f.buffer?.length);
        if (newAvatarFile) {
          if (existingUser.avatar) {
            await s3Utils.deleteFile(existingUser.avatar);
          }
          avatar = await s3Utils.uploadFile(newAvatarFile, `users/${id}/`);
        }
      }

      if (company) await companyDao.update({ name: company }, { id: existingUser.companyId }, trx);

      await userDao.update({ ...rest, avatar }, id, trx);

      if (user) await this.updateUserAssignments({ userId: id, dispatcherIds, driverIds, truckId }, trx);

      await trx.commit();

      return this.getOneById(id);
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async updateUserAssignments(
    {
      userId,
      driverIds,
      dispatcherIds,
      truckId,
    }: {
      userId: number;
      driverIds?: number[];
      dispatcherIds?: number[];
      truckId?: number;
    },
    transaction?: Transaction,
  ) {
    if (dispatcherIds) {
      await teamLeadDispatcherDao.deleteDispatchersOfTeamLeadByWhere(
        {
          dispatcherId: userId,
          ...(dispatcherIds.length > 0 && { dispatcherId: { [Op.notIn]: dispatcherIds } }),
        },
        transaction,
      );
      const existingDispatcherIds = await teamLeadDispatcherDao.getDispatcherIdsOfTeamLead(userId, transaction);

      const newDispatchers = dispatcherIds.filter((id) => !existingDispatcherIds.includes(id));
      await teamLeadDispatcherDao.bulkCreateDispatchersOfTeamLead(
        newDispatchers.map((dispatcherId) => ({ teamLeadDispatcherId: userId, dispatcherId })),
        transaction,
      );
    }

    if (driverIds) {
      await dispatcherDriversDao.deleteDriversOfDispatcherByWhere(
        {
          dispatcherId: userId,
          ...(driverIds.length > 0 && { driverId: { [Op.notIn]: driverIds } }),
        },
        transaction,
      );
      const existingDriversIds = await dispatcherDriversDao.getDriversIdsOfDispatcher(userId, transaction);

      const newDrivers = driverIds.filter((id) => !existingDriversIds.includes(id));
      await dispatcherDriversDao.bulkCreateDriversOfDispatcher(
        newDrivers.map((driverId) => ({ dispatcherId: userId, driverId })),
        transaction,
      );
    }

    if (truckId !== undefined) {
      if (truckId === null) {
        await truckDao.update({ driverId: null }, { driverId: userId }, transaction);
        return;
      }
      const truckAssigned = await truckDao.findOneByWhere({
        driverId: userId,
      });
      if (truckAssigned && truckAssigned.id !== truckId) {
        await truckDao.update({ driverId: null }, { id: truckAssigned.id }, transaction);
        await truckDao.update({ driverId: userId }, { id: truckId }, transaction);
      } else {
        await truckDao.update({ driverId: userId }, { id: truckId }, transaction);
      }
    }
  }

  async getAvailableDrivers(user: IReqUser, query: GetAvailableDriversParamsType) {
    let userId = undefined;
    let companyId = undefined;
    if (user?.roles.includes(ROLES_PERMISSIONS.ADMIN)) companyId = user.companyId;
    if (user?.roles.includes(ROLES_PERMISSIONS.DISPATCHER)) {
      userId = user.id;
      companyId = user.companyId;
    }
    return userDao.findAllAvailableDrivers(query, userId, companyId);
  }

  async list(query: UserListQueryType, user: IReqUser): Promise<Pick<User, 'id' | 'firstName' | 'lastName'>[]> {
    const params: IUserListQueryInternal = {
      ...(user.roles.includes(ROLES_PERMISSIONS.ADMIN) && { companyId: user.companyId }),
      'roles.name':
        query['roles.name'] === 'all'
          ? { [Op.in]: [ROLES_PERMISSIONS.ADMIN, ROLES_PERMISSIONS.DISPATCHER, ROLES_PERMISSIONS.DRIVER, ROLES_PERMISSIONS.ACCOUNTANT] }
          : query['roles.name'],
      id: { [Op.ne]: user.id },
    };
    return userDao.list(params);
  }
}

export default new UserService();
