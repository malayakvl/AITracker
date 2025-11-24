import type { FilterConfig } from "@/components/ui/Filters/filters.interfaces";
import React, { useEffect, useState } from "react";
import BaseDataTable, {
  type TableHeader,
} from "@components/ui/BaseDataTable.tsx";
import { useTableUrlState } from "@/hooks/useTableUrlState.ts";
import { useDebounce } from "use-debounce";
import { FiltersBar } from "@components/ui/Filters/FiltersBar.tsx";
import { SearchInput } from "@components/ui/Filters/SearchInput.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import { TablePagination } from "@components/ui/TablePagination.tsx";
import type { IFindAll } from "@/services/abstract/base.service.interfaces.ts";

type TablePageProps<T> = {
  headers: TableHeader<T>[];
  isSearch?: boolean;
  filtersConfig?: FilterConfig[];
  fetchData: (opts: {
    serverOptions: any;
    filters: any;
  }) => Promise<IFindAll<T>>;
  renderToolbar?: React.ReactNode;
  renderActions?: React.ReactNode;
  onRowClick?: (event: React.MouseEvent, row: T) => void;
  refresh: boolean;
};

export function TablePage<T extends Record<string, any>>({
  headers,
  isSearch = true,
  filtersConfig,
  fetchData,
  renderToolbar,
  renderActions,
  onRowClick,
  refresh,
}: TablePageProps<T>) {
  const { serverOptions, filters, setServerOptions, setFilter } =
    useTableUrlState({
      filterConfigs: filtersConfig,
      defaultPage: 1,
      defaultRowsPerPage: 10,
      defaultSortBy: "",
      defaultSortType: "asc",
      defaultSearch: "",
    });

  const [data, setData] = useState<{ rows: T[]; count: number }>({
    rows: [],
    count: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [searchInput, setSearchInput] = useState(serverOptions.search);
  const [debouncedValue] = useDebounce(searchInput, 600);

  useEffect(() => {
    if (serverOptions.search !== debouncedValue) {
      setServerOptions({
        ...serverOptions,
        page: 1,
        search: debouncedValue,
      });
    }
  }, [debouncedValue]);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const result = await fetchData({ serverOptions, filters });
        setData(result);
      } catch (error) {
        toast.error(getErrorMessage(error), { autoClose: 3000 });
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [JSON.stringify(serverOptions), JSON.stringify(filters), refresh]);

  useEffect(() => {
    setSearchInput(serverOptions.search);
  }, [serverOptions.search]);

  return (
    <div>
      {/* Toolbar */}
      {renderToolbar}
      <div className="filter-table flex-wrap flex align-middle bg-white border border-b-0 rounded-tl-[8px] rounded-tr-[8px] px-[24px] py-[16px] gap-[15px]">
        {isSearch && (
          <div className="xl:basis-[25%] lg:basis-[30%] w-full">
            <SearchInput
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
        )}
        {filtersConfig && filtersConfig.length && (
          <FiltersBar
            configs={filtersConfig}
            values={filters}
            onChange={setFilter}
          />
        )}
        {renderActions}
      </div>
      {/* Table */}
      <BaseDataTable
        headers={headers}
        items={data.rows}
        isLoading={isLoading}
        serverOptions={serverOptions}
        onServerOptionsChange={setServerOptions}
        onRowClick={onRowClick}
      />
      {/* Pagination */}
      <TablePagination
        page={serverOptions.page}
        rowsPerPage={serverOptions.rowsPerPage}
        totalCount={data.count}
        onPageChange={(page) =>
          setServerOptions({
            ...serverOptions,
            page,
          })
        }
        onRowsPerPageChange={(rowsPerPage) =>
          setServerOptions({
            ...serverOptions,
            page: 1,
            rowsPerPage,
          })
        }
      />
    </div>
  );
}
