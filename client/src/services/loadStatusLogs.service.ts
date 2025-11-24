import { $api } from "@lib/axios";
import type {
  ILoadStatusLogs,
  ILoadStatusLogsCreate,
} from "@/services/loadStatusLogs.service.interfaces.ts";

class LoadStatusLogsService {
  async createForPublic(
    data: ILoadStatusLogsCreate,
    trustedCarrierExternalId: string,
  ): Promise<ILoadStatusLogs[]> {
    const response = await $api.post(
      `public/${trustedCarrierExternalId}/load-status-logs`,
      data,
    );
    return response.data;
  }
}

export default new LoadStatusLogsService();
