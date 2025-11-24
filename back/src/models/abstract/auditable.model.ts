import { Index, CreatedAt, DeletedAt, UpdatedAt, Column, DataType } from 'sequelize-typescript';
import { BaseModel } from './base.model';

export abstract class AuditableModel<TAttributes extends {} = {}, TCreationAttributes extends {} = {}> extends BaseModel<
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

  @DeletedAt
  @Column({ type: DataType.DATE })
  declare deletedAt: Date | null;
}
