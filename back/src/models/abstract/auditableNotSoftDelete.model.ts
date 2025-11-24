import { Index, CreatedAt, UpdatedAt, Column, DataType } from 'sequelize-typescript';
import { BaseModel } from './base.model';

export abstract class AuditableNotSoftDeleteModel<TAttributes extends {} = {}, TCreationAttributes extends {} = {}> extends BaseModel<
  TAttributes,
  TCreationAttributes
> {
  @Index
  @CreatedAt
  @Column({ type: DataType.DATE })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ type: DataType.DATE })
  declare updatedAt: Date;
}
