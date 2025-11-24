import { IAuditableModel } from './abstract/auditable.model.interfaces';
import { ILoad } from './load.model.interfaces';
import { IUser } from './user.model.interfaces';
import { ITrustedCarrier } from './trustedCarrier.model.interfaces';

export interface ILoadComment extends IAuditableModel {
  trustedCarrierId: number | null;
  userId: number | null;
  loadId: number;
  comment: string;
  load: ILoad;
  user: IUser;
  trustedCarrier: ITrustedCarrier;
}

export interface ILoadCommentCreationalAttributes
  extends Omit<ILoadComment, 'id' | 'user' | 'trustedCarrier' | 'load' | 'createdAt' | 'updatedAt' | 'deletedAt'> {}
