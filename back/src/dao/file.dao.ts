import { Transaction } from 'sequelize';
import { IFileCreationAttributes } from '../models/file.model.interfaces';
import File from '../models/file.model';

class FileDao {
  create(data: IFileCreationAttributes, transaction?: Transaction): Promise<File> {
    return File.create(data, { ...(transaction && { transaction }) });
  }
}

export default new FileDao();
