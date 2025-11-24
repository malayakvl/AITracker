import { Transaction } from 'sequelize';
import LoadFile from '../models/loadFile.model';
import { ILoadFileCreationAttributes } from '../models/loadFile.model.interfaces';
import fileDao from './file.dao';
import { IFileCreationAttributes } from '../models/file.model.interfaces';

class LoadFileDao {
  async create(data: Omit<ILoadFileCreationAttributes, 'fileId'> & IFileCreationAttributes, transaction?: Transaction): Promise<LoadFile> {
    const { path, createdById, ...loadFileData } = data;
    const file = await fileDao.create(
      {
        path,
        createdById,
      },
      transaction,
    );
    return LoadFile.create({ ...loadFileData, fileId: file.id }, { ...(transaction && { transaction }) });
  }
}

export default new LoadFileDao();
