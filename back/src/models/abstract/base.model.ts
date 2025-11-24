import { Model, Column, DataType, PrimaryKey, AutoIncrement } from 'sequelize-typescript';

export abstract class BaseModel<TAttributes extends {} = {}, TCreationAttributes extends {} = {}> extends Model<
  TAttributes,
  TCreationAttributes
> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;
}
