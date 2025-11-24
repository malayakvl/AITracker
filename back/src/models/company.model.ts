import { Table, Column, DataType, Index, HasMany, Scopes } from 'sequelize-typescript';
import { literal, Op } from 'sequelize';
import { AuditableModel } from './abstract/auditable.model';
import { ICompany, ICompanyCreationAttributes } from './company.model.interfaces';
import User from './user.model';
import { ROLES_PERMISSIONS } from '../constant/roles.const';

@Scopes(() => ({
  all: {
    attributes: [
      'id',
      'name',
      'mcNumber',
      'isBlock',
      'createdAt',
      [
        literal(`(
          SELECT COUNT(DISTINCT u.id)
          FROM users u
          JOIN user_roles ur ON ur.user_id = u.id
          JOIN roles r ON r.id = ur.role_id
          WHERE u.company_id = Company.id
            AND r.name = '${ROLES_PERMISSIONS.DRIVER}'
        )`),
        'driverCount',
      ],
      [
        literal(`(
          SELECT COUNT(DISTINCT u.id)
          FROM users u
          JOIN user_roles ur ON ur.user_id = u.id
          JOIN roles r ON r.id = ur.role_id
          WHERE u.company_id = Company.id
            AND r.name = '${ROLES_PERMISSIONS.DISPATCHER}'
        )`),
        'dispatcherCount',
      ],
    ],
    include: [
      {
        association: 'users',
        attributes: ['id', 'firstName', 'lastName', 'email', 'phone', 'avatar'],
        required: true,
        include: [
          {
            association: 'roles',
            attributes: ['name'],
            where: { name: { [Op.in]: [ROLES_PERMISSIONS.ADMIN, ROLES_PERMISSIONS.BROKER] } },
            through: { attributes: [] },
          },
        ],
      },
    ],
  },
}))
@Table({
  tableName: 'companies',
  timestamps: true,
  paranoid: true,
})
export default class Company extends AuditableModel<ICompany, ICompanyCreationAttributes> {
  @Index
  @Column(DataType.STRING)
  declare name: string;

  @Index
  @Column(DataType.STRING)
  declare mcNumber: string | null;

  @Column(DataType.BOOLEAN)
  declare isBlock: boolean;

  @HasMany(() => User, { foreignKey: 'companyId' })
  declare users: User[];
}
