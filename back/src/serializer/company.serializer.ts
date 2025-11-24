import { Model } from 'sequelize';
import { ICrudSerializer } from './crud.serializer.interfaces';
import Company from '../models/company.model';
import { ICompany, ICompanySerialized } from '../models/company.model.interfaces';
import { ROLES_PERMISSIONS } from '../constant/roles.const';

class CompanySerializer implements ICrudSerializer<Company, ICompany> {
  async serializeOne(company: Company | null): Promise<ICompanySerialized | null> {
    if (!company) return null;

    const plain = company instanceof Model ? company.get({ plain: true }) : company;
    const user = plain.users ? plain.users[0] : null;

    return {
      id: plain.id,
      name: plain.name,
      mcNumber: plain.mcNumber,
      isBlock: plain.isBlock,
      createdAt: plain.createdAt,
      ...(plain?.driverCount && { driverCount: plain.driverCount }),
      ...(plain?.dispatcherCount && { dispatcherCount: plain.dispatcherCount }),
      ...(user?.firstName && { firstName: user.firstName }),
      ...(user?.lastName && { lastName: user.lastName }),
      ...(user?.email && { email: user.email }),
      ...(user?.phone && { phone: user.phone }),
      ...(user?.roles && { roles: user.roles }),
    };
  }

  async serializeAll(companies: Company[]): Promise<ICompany[]> {
    if (!companies.length) return [];

    const moderateUsers = await Promise.all(companies.map((company) => this.serializeOne(company)));
    return moderateUsers.filter((u): u is ICompany => u !== null);
  }

  countRoles(res: Record<string, number>) {
    let mappedRoles: Record<string, number> = {};

    Object.entries(res).map(([key, value]) => {
      switch (key) {
        case ROLES_PERMISSIONS.ADMIN:
        case ROLES_PERMISSIONS.BROKER:
          return (mappedRoles[key] = value);
      }
    });

    const counts: number[] = Object.keys(mappedRoles).map((key) => mappedRoles[key]);
    const all = counts.reduce((acc, val) => acc + val, 0);

    return { all, ...mappedRoles };
  }
}

export default new CompanySerializer();
