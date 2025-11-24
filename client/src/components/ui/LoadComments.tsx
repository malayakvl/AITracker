import React, { useState, useEffect } from "react";
import loadsService from "@/services/loads.service.ts";
import type { ILoadComment } from "@/services/loadComments.service.interfaces.ts";
import { toast } from "react-toastify";
import loadCommentsService from "@/services/loadComments.service.ts";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BaseInput from "@components/ui/BaseInput.tsx";

interface CommentsListProps {
  loadId: number;
  isShowForm: boolean;
  trustedCarrierExternalId?: string;
}

const LoadCommentsList: React.FC<CommentsListProps> = ({
  loadId,
  isShowForm = true,
  trustedCarrierExternalId,
}) => {
  const [comments, setComments] = useState<ILoadComment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const rowsPerPage = 5;

  const fetchComments = async (pageNumber: number) => {
    setLoading(true);
    try {
      const res = trustedCarrierExternalId
        ? await loadsService.getAllLoadCommentsForPublic(
            loadId,
            trustedCarrierExternalId,
            {
              page: pageNumber,
              rowsPerPage,
            },
          )
        : await loadsService.getAllLoadComments(loadId, {
            page: pageNumber,
            rowsPerPage,
          });
      setComments(res.rows);
      setTotalCount(res.count);
    } catch (error) {
      toast.error(error as string, {
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loadId) {
      fetchComments(page);
    }
  }, [loadId, page]);

  const handleAddComment = async () => {
    if (!trustedCarrierExternalId) return;
    if (!newComment.trim()) return;

    try {
      await loadCommentsService.createForPublic(
        {
          loadId,
          comment: newComment,
        },
        trustedCarrierExternalId,
      );

      setNewComment("");
      setPage(1);
      await fetchComments(1);
      toast.success("Comment add successfully.");
    } catch (error) {
      toast.error(error as string, {
        autoClose: 3000,
      });
    }
  };

  const totalPages = Math.ceil(totalCount / rowsPerPage);

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <h6 className="font-medium mb-4">Comments</h6>
      {isShowForm && (
        <div className="p-4 border rounded-lg shadow-sm bg-white">
          <BaseInput
            name="comment"
            type="textarea"
            className="w-full border rounded p-2 mb-2 text-sm focus:ring focus:ring-blue-300"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Enter your comment here..."
          />
          <BaseButton
            onClick={handleAddComment}
            variant="primary-outline"
            size="sm"
          >
            Add comment
          </BaseButton>
        </div>
      )}

      {loading ? (
        <p className="text-center text-gray-500">loading...</p>
      ) : (
        <ul className="space-y-2">
          {comments.map((c) => (
            <li key={c.id} className="p-3 border rounded-lg text-sm shadow-sm">
              <p>{c.comment}</p>
              <span className="block text-xs mt-1">
                {new Date(c.createdAt).toLocaleString()}
              </span>
              {/*<div className="flex justify-end">*/}
              {/*  <button */}
              {/*    className="mt-2 text-xs text-blue-600 hover:text-blue-800"*/}
              {/*    onClick={() => {*/}
              {/*      // Handle reply action*/}
              {/*      const userName = c.user ? `${c.user.firstName} ${c.user.lastName}` : 'User';*/}
              {/*      setNewComment(`@${userName} `);*/}
              {/*    }}*/}
              {/*  >*/}
              {/*    Reply*/}
              {/*  </button>*/}
              {/*</div>*/}
            </li>
          ))}
        </ul>

      )}
      {totalPages > 1 && (
        <div className="flex justify-center space-x-2 mt-4">
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default LoadCommentsList;
