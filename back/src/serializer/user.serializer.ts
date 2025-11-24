import { Model } from 'sequelize';
import User from '../models/user.model';
import { IUser } from '../models/user.model.interfaces';
import { mapFileToSignedUrl } from '../helpers/mapFileToSignedUrl.helper';
import { KEYS_TO_SIGNED_URL } from '../constant/keysToSignedUrl.const';
import { ICrudSerializer } from './crud.serializer.interfaces';

class UserSerializer implements ICrudSerializer<User, IUser> {
  async serializeOne(user: User | null): Promise<IUser | null> {
    if (!user) return null;

    const plain = user instanceof Model ? user.get({ plain: true }) : user;

    return mapFileToSignedUrl<IUser>(plain, KEYS_TO_SIGNED_URL.AVATAR);
  }

  async serializeAll(users: User[]): Promise<IUser[]> {
    if (!users.length) return [];
    const moderateUsers = await Promise.all(users.map((user) => this.serializeOne(user)));
    return moderateUsers.filter((u): u is IUser => u !== null);
  }
}

export default new UserSerializer();
