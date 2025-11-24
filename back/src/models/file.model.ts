import { Table, Column, DataType, Index, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { AuditableModel } from './abstract/auditable.model';
import { IFile, IFileCreationAttributes } from './file.model.interfaces';
import User from './user.model';

@Table({
  tableName: 'files',
  timestamps: true,
  paranoid: true,
})
export default class File extends AuditableModel<IFile, IFileCreationAttributes> {
  @Index
  @Column(DataType.STRING)
  declare path: string;

  @ForeignKey(() => User)
  @Column({ field: 'created_by_id', type: DataType.INTEGER })
  declare createdById: number;

  @BelongsTo(() => User, { as: 'createdBy', foreignKey: 'created_by_id' })
  declare createdBy: User;
}
