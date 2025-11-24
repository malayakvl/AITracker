import { IAuditableModel } from './abstract/auditable.model.interfaces';
import { LoadFileType } from '../constant/loadFileTypes.const';
import File from './file.model';
import Load from './load.model';

export interface ILoadFile extends IAuditableModel {
  fileType: LoadFileType;
  loadId: number;
  fileId: number;
  file: File;
  load: Load;
}

export interface ILoadFileCreationAttributes extends Omit<ILoadFile, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'file' | 'load'> {}
