import { Model } from 'sequelize';
import { mapFileToSignedUrl } from '../helpers/mapFileToSignedUrl.helper';
import { KEYS_TO_SIGNED_URL } from '../constant/keysToSignedUrl.const';
import LoadOrder from 'src/models/loadOrder.model';
import { ILoadOrder } from 'src/models/loadOrder.model.interfaces';

class LoadOrderSerializer {
  async serializeLoadOrder(loadOrder: LoadOrder | ILoadOrder | null): Promise<ILoadOrder | null> {
    if (!loadOrder) return null;

    const plain = loadOrder instanceof Model ? loadOrder.get({ plain: true }) : loadOrder;

    const broker = plain.broker ? await mapFileToSignedUrl(plain.broker, KEYS_TO_SIGNED_URL.AVATAR) : null;
    const driver = plain.driver ? await mapFileToSignedUrl(plain.driver, KEYS_TO_SIGNED_URL.AVATAR) : null;
    const dispatcher = plain.dispatcher ? await mapFileToSignedUrl(plain.dispatcher, KEYS_TO_SIGNED_URL.AVATAR) : null;

    return { ...plain, ...(broker && { broker }), ...(driver && { driver }), ...(dispatcher && { dispatcher }) };
  }

  async serializeLoadOrders(loadOrders: (LoadOrder | ILoadOrder)[]) {
    if (!loadOrders) return [];

    const moderatedLoadOrders = loadOrders.map((loadOrder) => this.serializeLoadOrder(loadOrder));
    return Promise.all(moderatedLoadOrders);
  }
}

export default new LoadOrderSerializer();
