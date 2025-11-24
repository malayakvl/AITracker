import { Transaction, WhereOptions } from 'sequelize';
import { ICompany, ICompanyCreationAttributes, ICompanyUpdateAttributes } from '../models/company.model.interfaces';
import Company from '../models/company.model';
import { BaseDao } from './abstract/base.dao';

class CompanyDao extends BaseDao<Company, ICompany> {
  constructor() {
    super(Company);
  }

  create(data: ICompanyCreationAttributes, transaction?: Transaction): Promise<Company> {
    return Company.create(data, { ...(transaction && { transaction }) });
  }

  async update(data: Partial<ICompanyUpdateAttributes>, where: WhereOptions<ICompany>, transaction?: Transaction): Promise<[number]> {
    return Company.update(data, { where, ...(transaction && { transaction }) });
  }

  async isCompanyExist(data: { mcNumber: string | null; company: string }, transaction?: Transaction): Promise<Company | null> {
    return Company.findOne({ where: { mcNumber: data.mcNumber, name: data.company }, ...(transaction && { transaction }) });
  }

  async findOneByWhere(where: WhereOptions<ICompany>, transaction?: Transaction): Promise<Company | null> {
    return Company.findOne({ where, ...(transaction && { transaction }) });
  }

  async deleteByWhere(where: WhereOptions<ICompany>, transaction?: Transaction): Promise<number> {
    return Company.destroy({ where, ...(transaction && { transaction }) });
  }
}

export default new CompanyDao();
