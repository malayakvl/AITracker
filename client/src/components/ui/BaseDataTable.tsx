import React, { useMemo } from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { Triangle } from "lucide-react";
import { formatedDateTime } from "@lib/formatedDateTime.ts";

// Типизация пропсов
export interface TableHeader<T = any> {
  title: string;
  value: string;
  sortable?: boolean;
  width?: string;
  render?: (row: T) => React.ReactNode;
}

export type ServerOptions = {
  page: number;
  search: string;
  rowsPerPage: number;
  sortBy?: string;
  sortType?: "asc" | "desc";
};
export type OnServerOptionsChange = (options: ServerOptions) => void;

interface BaseDataTableProps<T> {
  headers: TableHeader<T>[];
  items: T[];
  onRowClick?: (event: React.MouseEvent, row: T) => void;
  isLoading?: boolean;
  serverOptions: ServerOptions;
  onServerOptionsChange: OnServerOptionsChange;
}

const getValueByPath = (obj: any, path: string) => {
  return path.split(".").reduce((acc, part) => acc?.[part], obj);
};

const renderCell = <T,>(header: TableHeader<T>, row: T) => {
  if (header.render) return header.render(row);
  const value = getValueByPath(row, header.value);
  if (header.value.includes("createdAt") || header.value.includes("updatedAt"))
    return <span className="date">{formatedDateTime(value)}</span>;
  return String(value ?? "");
};

const BaseDataTable = <T extends Record<string, any>>({
  headers,
  items,
  onRowClick,
  isLoading = false,
  serverOptions,
  onServerOptionsChange,
}: BaseDataTableProps<T>) => {
  const columns = useMemo<ColumnDef<T>[]>(() => {
    return headers.map((header) => {
      const col: ColumnDef<T> = {
        id: header.value,
        accessorKey: header.value,
        header: () => header.title,
        cell: (info) => renderCell(header, info.row.original),
        enableSorting: header.sortable ?? false,
      };
      if (header.width) {
        col.size = parseInt(header.width);
      }
      return col;
    });
  }, [headers]);

  // Управление сортировкой и пагинацией через react-table
  const table = useReactTable({
    data: items,
    columns,
    manualSorting: true,
    state: {
      sorting: serverOptions.sortBy
        ? [
            {
              id: serverOptions.sortBy,
              desc: serverOptions.sortType === "desc",
            },
          ]
        : [],
    },
    onSortingChange: (updater) => {
      let nextSorting: SortingState = [];
      if (typeof updater === "function") {
        nextSorting = updater(
          serverOptions.sortBy
            ? [
                {
                  id: serverOptions.sortBy,
                  desc: serverOptions.sortType === "desc",
                },
              ]
            : [],
        );
      } else {
        nextSorting = updater;
      }
      let sortBy = "";
      let sortType: "asc" | "desc" = "asc";
      if (nextSorting.length > 0) {
        sortBy = nextSorting[0].id as string;
        sortType = nextSorting[0].desc ? "desc" : "asc";
      }
      onServerOptionsChange({
        ...serverOptions,
        sortBy,
        sortType,
      });
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="relative w-full">
      <div className="w-full overflow-x-auto">
        <table className="min-w-max table-auto w-full">
          <thead className="bg-gray-100 border text-caption-sm uppercase text-normal text-left">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    style={{ width: header.getSize() }}
                    className="first:pl-[24px] last:pr-[24px] py-[20px] px-[10px]"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center select-none">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                      {header.column.getCanSort() && (
                        <span className="ml-2 flex flex-col items-center w-4 h-4 justify-center">
                          <Triangle
                            size={14}
                            className={
                              header.column.getIsSorted() === "asc"
                                ? "text-blue-500"
                                : "text-gray-400 opacity-50"
                            }
                            style={{ marginBottom: "-2px" }}
                          />
                          <Triangle
                            size={14}
                            className={
                              header.column.getIsSorted() === "desc"
                                ? "text-blue-500"
                                : "text-gray-400 opacity-50"
                            }
                            style={{
                              marginTop: "-2px",
                              transform: "rotate(180deg)",
                            }}
                          />
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white text-light text-sm">
            {isLoading && (
              <tr>
                <td colSpan={headers.length} className="text-center py-[20px]">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary-500 border-t-transparent" />
                </td>
              </tr>
            )}
            {items.length === 0 && !isLoading && (
              <tr>
                <td colSpan={headers.length} className="text-center py-[20px]">
                  No data
                </td>
              </tr>
            )}
            {!isLoading && (
              <>
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={(e) => onRowClick?.(e, row.original)}
                    className={[
                      "border",
                      onRowClick ? "cursor-pointer hover:bg-gray-100" : "",
                    ].join(" ")}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="first:pl-[24px] last:pr-[24px] py-[20px] px-[10px]"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BaseDataTable;
