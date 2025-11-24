import { Table, Column, DataType, Index, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { AuditableModel } from './abstract/auditable.model';
import Load from './load.model';
import File from './file.model';
import { LOAD_FILE_TYPES, LoadFileType } from '../constant/loadFileTypes.const';
import { ILoadFile, ILoadFileCreationAttributes } from './loadFile.model.interfaces';

@Table({
  tableName: 'load_files',
  timestamps: true,
  paranoid: true,
})
export default class LoadFile extends AuditableModel<ILoadFile, ILoadFileCreationAttributes> {
  @ForeignKey(() => Load)
  @Column({ field: 'load_id', type: DataType.INTEGER })
  declare loadId: number;

  @BelongsTo(() => Load, { as: 'load', foreignKey: 'load_id' })
  declare load: Load;

  @ForeignKey(() => File)
  @Column({ field: 'file_id', type: DataType.INTEGER })
  declare fileId: number;

  @BelongsTo(() => File, { as: 'file', foreignKey: 'file_id' })
  declare file: File;

  @Index
  @Column(DataType.ENUM(...Object.values(LOAD_FILE_TYPES)))
  declare fileType: LoadFileType;
}
