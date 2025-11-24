import { LoadCommentsGetAllQueryType } from '../schemas/loadComments.schema';

export interface ILoadCommentGetAllQueryInternal extends LoadCommentsGetAllQueryType {
  filters: {
    userId?: number;
    trustedCarrierId?: number;
    loadId: number;
  };
}
