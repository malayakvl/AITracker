import { BaseService } from "@/services/abstract/base.service.ts";
import { $authApi, $api } from "@lib/axios";
import type {
  ILoadCreate,
  ILoads,
} from "@/services/loads.service.interfaces.ts";
import type { IFindAll } from "@/services/abstract/base.service.interfaces.ts";
import type { ILoadComment } from "@/services/loadComments.service.interfaces.ts";

class LoadsService extends BaseService<ILoads, ILoadCreate> {
  constructor() {
    super($authApi, "/loads");
  }

  async getAllForPublic(
    trustedCarrierExternalId: string,
    params?: Record<string, any>,
  ): Promise<IFindAll<ILoads>> {
    const res = await $api.get<IFindAll<ILoads>>(
      `public/${trustedCarrierExternalId + this.path}`,
      {
        params,
      },
    );
    return res.data;
  }

  async getOneForPublic(
    id: number,
    trustedCarrierExternalId: string,
  ): Promise<ILoads> {
    const res = await $api.get<ILoads>(
      `public/${trustedCarrierExternalId + this.path}/${id}`,
    );
    return res.data;
  }

  async getAllForLoadBoard(
    params?: Record<string, any>,
  ): Promise<IFindAll<ILoads>> {
    const res = await this.axios.get<IFindAll<ILoads>>(
      `${this.path}/load-board`,
      {
        params,
      },
    );
    return res.data;
  }

  async getOneForLoadBoard(id: number): Promise<ILoads> {
    const res = await this.axios.get<ILoads>(`${this.path}/load-board/${id}`);
    return res.data;
  }

  async getAllCountForPublic(
    trustedCarrierExternalId: string,
    params?: Record<string, any>,
  ): Promise<Record<string, number>> {
    const res = await $api.get<Record<string, number>>(
      `public/${trustedCarrierExternalId + this.path}/count`,
      {
        params,
      },
    );
    return res.data;
  }

  async getAllCountForLoadBoard(
    params?: Record<string, any>,
  ): Promise<Record<string, number>> {
    const res = await this.axios.get<Record<string, number>>(
      `${this.path}/load-board/count`,
      {
        params,
      },
    );
    return res.data;
  }

  async getAllCount(
    params?: Record<string, any>,
  ): Promise<Record<string, number>> {
    const res = await this.axios.get<Record<string, number>>(
      `${this.path}/count`,
      {
        params,
      },
    );
    return res.data;
  }

  async getAllLoadComments(
    loadId: number,
    params?: Record<string, any>,
  ): Promise<IFindAll<ILoadComment>> {
    const res = await this.axios.get<IFindAll<ILoadComment>>(
      `${this.path}/${loadId}/comments`,
      {
        params,
      },
    );
    return res.data;
  }

  async getAllLoadCommentsForPublic(
    loadId: number,
    trustedCarrierExternalId: string,
    params?: Record<string, any>,
  ): Promise<IFindAll<ILoadComment>> {
    const res = await $api.get<IFindAll<ILoadComment>>(
      `public/${trustedCarrierExternalId + this.path}/${loadId}/comments`,
      {
        params,
      },
    );
    return res.data;
  }
}

export default new LoadsService();
