import { useSearchParams } from "react-router-dom";
import { useCallback, useMemo } from "react";
import type { ServerOptions } from "@components/ui/BaseDataTable.tsx";
import type { FilterConfig } from "@components/ui/Filters/filters.interfaces.ts";

type UseTableUrlStateProps = {
  filterConfigs?: FilterConfig[];
  defaultPage?: number;
  defaultRowsPerPage?: number;
  defaultSortBy?: string;
  defaultSortType?: string;
  defaultSearch?: string;
};

export function useTableUrlState({
  filterConfigs = [],
  defaultPage = 1,
  defaultRowsPerPage = 10,
  defaultSortBy = "",
  defaultSortType = "asc",
  defaultSearch = "",
}: UseTableUrlStateProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Вычисляем allowedKeys и дефолты один раз (useMemo!)
  const { allowedKeys, defaultServerOptionValues, defaultFilterValues } =
    useMemo(() => {
      const defaultServerOptionValues = {
        page: String(defaultPage),
        rowsPerPage: String(defaultRowsPerPage),
        sortBy: defaultSortBy,
        sortType: defaultSortType,
        search: defaultSearch,
      };
      const defaultFilterValues: Record<
        string,
        string | number | string[] | undefined
      > = {};
      filterConfigs.forEach((f) => {
        defaultFilterValues[f.name] = f.defaultValue ?? "";
      });
      return {
        allowedKeys: [
          ...Object.keys(defaultServerOptionValues),
          ...filterConfigs.map((f) => f.name),
        ],
        defaultServerOptionValues,
        defaultFilterValues,
      };
    }, [
      filterConfigs,
      defaultPage,
      defaultRowsPerPage,
      defaultSortBy,
      defaultSortType,
      defaultSearch,
    ]);

  // 2. Парсим serverOptions из url (примитивы)
  const page = Number(searchParams.get("page") ?? defaultPage);
  const rowsPerPage = Number(
    searchParams.get("rowsPerPage") ?? defaultRowsPerPage,
  );
  const sortBy = searchParams.get("sortBy") ?? defaultSortBy;
  const sortType =
    (searchParams.get("sortType") as "asc" | "desc") ??
    (defaultSortType as "asc" | "desc");
  const search = searchParams.get("search") ?? defaultSearch;

  const serverOptions: ServerOptions = {
    page,
    rowsPerPage,
    sortBy,
    sortType,
    search,
  };

  // 3. Фильтры из url и дефолтов
  const filters = useMemo(() => {
    return filterConfigs.reduce<
      Record<string, string | number | string[] | undefined>
    >((acc, filter) => {
      const value = searchParams.get(filter.name);
      if (value && value.includes(",")) {
        acc[filter.name] = value.split(",");
      } else {
        acc[filter.name] = value ?? filter.defaultValue ?? "";
      }

      return acc;
    }, {});
  }, [filterConfigs, searchParams]);

  // 4. Универсальный update — для serverOptions и фильтров
  const updateUrlState = useCallback(
    (
      patch: Partial<
        ServerOptions & Record<string, string | number | string[]>
      >,
    ) => {
      const current = Object.fromEntries(searchParams);
      const merged: Record<string, string> = { ...current };

      // Применяем новые значения
      Object.entries(patch).forEach(([key, val]) => {
        // Если это serverOption и совпадает с дефолтом — убираем из url
        if (
          key in defaultServerOptionValues &&
          String(val) ===
            defaultServerOptionValues[
              key as keyof typeof defaultServerOptionValues
            ]
        ) {
          delete merged[key];
        }
        // Если это фильтр и совпадает с дефолтом — убираем из url
        else if (
          key in defaultFilterValues &&
          String(val) === String(defaultFilterValues[key])
        ) {
          delete merged[key];
        }

        // Якщо це масив, перетворюємо на строку
        else if (Array.isArray(val)) {
          if (val.length === 0) {
            // Якщо масив пустий — видаляємо
            delete merged[key];
          } else {
            merged[key] = val.join(","); // Перетворюємо масив у строку, розділену комами
          }
        }

        // Если пустое значение — убираем
        else if (val === undefined || val === "") {
          delete merged[key];
        } else {
          merged[key] = String(val);
        }
      });

      // Оставляем только разрешённые ключи
      Object.keys(merged).forEach((key) => {
        if (!allowedKeys.includes(key)) delete merged[key];
      });

      setSearchParams(merged);
    },
    [
      setSearchParams,
      searchParams,
      allowedKeys,
      defaultServerOptionValues,
      defaultFilterValues,
    ],
  );

  // 5. Методы для использования
  const setServerOptions = useCallback(
    (opts: ServerOptions) => updateUrlState(opts),
    [updateUrlState],
  );

  const setFilter = useCallback(
    (key: string, value: string | number | string[]) =>
      updateUrlState({ [key]: value }),
    [updateUrlState],
  );

  const resetFilters = useCallback(() => {
    // Сбрасываем только фильтры, serverOptions не трогаем
    const current = Object.fromEntries(searchParams);
    filterConfigs.forEach((f) => {
      delete current[f.name];
    });
    setSearchParams(current);
  }, [filterConfigs, searchParams, setSearchParams]);

  return { serverOptions, filters, setServerOptions, setFilter, resetFilters };
}
