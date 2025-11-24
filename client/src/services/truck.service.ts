import { $authApi } from "@lib/axios";
import { BaseService } from "@/services/abstract/base.service.ts";
import type {
  ITruck,
  ITruckCreate,
} from "@/services/truck.service.interfaces.ts";

class TruckService extends BaseService<ITruck, ITruckCreate> {
  constructor() {
    super($authApi, "/trucks");
  }

  async getList(): Promise<Pick<ITruck, "id" | "truckNumber">[]> {
    const response =
      await $authApi.get<Pick<ITruck, "id" | "truckNumber">[]>("/trucks/list");
    return response.data;
  }
}
export default new TruckService();
