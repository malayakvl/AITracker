import { TrustedCarrierGetAllQueryType } from '../schemas/trustedCarrier.schema';

export interface ITrustedCarrierGetAllQueryInternal extends TrustedCarrierGetAllQueryType {
  filters: {
    brokerId?: number;
  };
}
