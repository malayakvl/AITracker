import { ICrudService, Request } from '../services/abstract/crud.service.interfaces';
import { IReqUser } from '../shared/global.interface';
import Company from '../models/company.model';
import { IUserGetAllQueryInternal } from '../services/user.service.interfaces';
import companyDao from '../dao/company.dao';
import { CompanyGetCompanyQueryType, UpdateCompanyDtoType } from '../schemas/company.schema';
import { DB } from '../storages/db.storage';
import { BadRequest } from 'http-errors';
import { ERRORS } from '../constant/errors.const';
import mapCountsUtil from '../utils/mapCounts.util';
import { Op } from 'sequelize';
import { ROLES_PERMISSIONS } from '../constant/roles.const';

class CompanyService implements ICrudService<{}, Company> {
  private handleQueryParams(params: CompanyGetCompanyQueryType): IUserGetAllQueryInternal {
    const filters: IUserGetAllQueryInternal['filters'] = {
      ...params.filters,
      'users.roles.name':
        params.filters?.['users.roles.name'] === 'all'
          ? { [Op.in]: [ROLES_PERMISSIONS.BROKER, ROLES_PERMISSIONS.ADMIN] }
          : params.filters?.['users.roles.name'],
    };

    return {
      ...params,
      filters,
    };
  }

  create(_data: Request.Create<Company>): Promise<{} | null> {
    throw new Error('Method not implemented.');
  }

  async update({ data, id }: Request.Update<UpdateCompanyDtoType>): Promise<[number]> {
    const trx = await DB.transaction();
    try {
      const existingCompany = await companyDao.findOneByWhere({ id }, trx);
      if (!existingCompany) throw new BadRequest(ERRORS.NOT_FOUND);

      const res = await companyDao.update(data, { id }, trx);

      await trx.commit();
      return res;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  getOneById(_id: number, _user?: IReqUser): Promise<{} | null> {
    throw new Error('Method not implemented.');
  }

  async delete(id: number, _user: IReqUser): Promise<number> {
    const trx = await DB.transaction();
    try {
      const existingCompany = await companyDao.findOneByWhere({ id }, trx);
      if (!existingCompany) throw new BadRequest(ERRORS.NOT_FOUND);

      const res = await companyDao.deleteByWhere({ id }, trx);

      await trx.commit();
      return res;
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  getAll(query: Request.Query) {
    const queryParams = this.handleQueryParams(query);

    return companyDao.findAndCountAll(queryParams);
  }

  async countByRole(query: CompanyGetCompanyQueryType): Promise<Record<string, number>> {
    const queryParams = this.handleQueryParams(query);
    delete queryParams.filters?.['users.roles.name'];

    const counts = await companyDao.countGroupedByParameter(queryParams, 'users.roles.name');

    return mapCountsUtil.count(counts, 'users.roles.name');
  }
}

export default new CompanyService();
