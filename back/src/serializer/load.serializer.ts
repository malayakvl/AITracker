import { Model } from 'sequelize';
import Load from '../models/load.model';
import { ILoad } from '../models/load.model.interfaces';
import { mapFileToSignedUrl } from '../helpers/mapFileToSignedUrl.helper';
import { KEYS_TO_SIGNED_URL } from '../constant/keysToSignedUrl.const';

class LoadSerializer {
  async serializeLoad(load: Load | ILoad | null): Promise<ILoad | null> {
    if (!load) return null;

    const plain = load instanceof Model ? load.get({ plain: true }) : load;

    const broker = plain.broker ? await mapFileToSignedUrl(plain.broker, KEYS_TO_SIGNED_URL.AVATAR) : null;
    const driver = plain.driver ? await mapFileToSignedUrl(plain.driver, KEYS_TO_SIGNED_URL.AVATAR) : null;
    const dispatcher = plain.dispatcher ? await mapFileToSignedUrl(plain.dispatcher, KEYS_TO_SIGNED_URL.AVATAR) : null;
    const loadFiles = plain.loadFiles ? await mapFileToSignedUrl(plain.loadFiles, KEYS_TO_SIGNED_URL.PATH) : null;

    return {
      ...plain,
      ...(broker && { broker }),
      ...(driver && { driver }),
      ...(dispatcher && { dispatcher }),
      ...(loadFiles && { loadFiles }),
    };
  }
}

export default new LoadSerializer();
