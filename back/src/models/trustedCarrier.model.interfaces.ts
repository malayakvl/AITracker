import User from './user.model';
import { IAuditableNotSoftDelete } from './abstract/auditableNotSoftDelete.model.interfaces';

export interface ITrustedCarrier extends IAuditableNotSoftDelete {
  externalId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  broker: User;
  brokerId: number;
  isGod: boolean;
}

export interface ITrustedCarrierCreationalAttributes
  extends Omit<ITrustedCarrier, 'id' | 'broker' | 'companyName' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'isGod'> {}
