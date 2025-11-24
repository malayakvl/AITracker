import React, { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BaseSelect from "@components/ui/BaseSelect";
import { PAGINATION_ROWS_PER_PAGE } from "@/consts/pagination.const";

interface TablePaginationProps {
  page: number;
  rowsPerPage: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
  className?: string;
}

export const TablePagination: React.FC<TablePaginationProps> = ({
  page,
  rowsPerPage,
  totalCount,
  onPageChange,
  onRowsPerPageChange,
  className = "",
}) => {
  const paginationLabel = useMemo(() => {
    const from = (page - 1) * rowsPerPage + 1;
    const to = Math.min(page * rowsPerPage, totalCount);
    return `${from}-${to} of ${totalCount}`;
  }, [page, rowsPerPage, totalCount]);

  const maxPage = Math.ceil(totalCount / rowsPerPage);

  return (
    <div
      className={`flex justify-between items-center bg-white border border-t-0 rounded-bl-[8px] rounded-br-[8px] px-[24px] py-[16px] gap-4 ${className}`}
      role="navigation"
    >
      <div className="flex items-center gap-2">
        <p>Rows per page:</p>
        <BaseSelect
          value={rowsPerPage}
          isClearable={false}
          options={PAGINATION_ROWS_PER_PAGE}
          onChange={(value) => onRowsPerPageChange(Number(value))}
        />
      </div>

      <div className="flex items-center gap-4">
        <p>{paginationLabel}</p>
        <div className="flex gap-1">
          <button
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50 disabled:hover:bg-transparent"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50 disabled:hover:bg-transparent"
            disabled={page >= maxPage}
            onClick={() => onPageChange(page + 1)}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
