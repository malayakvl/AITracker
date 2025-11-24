import { BaseService } from "@/services/abstract/base.service.ts";
import { $authApi } from "@lib/axios";
import type {
  ITrustedCarrier,
  ITrustedCarrierCreate,
  ITrustedCarrierList,
} from "@/services/trustedCarrier.service.interfaces.ts";

class TrustedCarriersService extends BaseService<
  ITrustedCarrier,
  ITrustedCarrierCreate
> {
  constructor() {
    super($authApi, "/trusted-carriers");
  }

  async getList(): Promise<ITrustedCarrierList[]> {
    const response = await $authApi.get(`/trusted-carriers/list`);
    return response.data;
  }
}

export default new TrustedCarriersService();
