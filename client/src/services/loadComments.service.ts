import { $api } from "@lib/axios";
import type {
  ILoadComment,
  ILoadCommentCreate,
} from "@/services/loadComments.service.interfaces.ts";

class LoadCommentsService {
  async createForPublic(
    data: ILoadCommentCreate,
    trustedCarrierExternalId: string,
  ): Promise<ILoadComment> {
    const response = await $api.post(
      `public/${trustedCarrierExternalId}/load-comments`,
      data,
    );
    return response.data;
  }
}

export default new LoadCommentsService();
