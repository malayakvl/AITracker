import loadsService from "@/services/loads.service.ts";
import type { FilterConfig } from "@/components/ui/Filters/filters.interfaces";

interface updateFilterCountsProps {
  filtersConfig: FilterConfig[];
  fieldName: string;
  filters: any;
  serverOptions: any;
  isLoadBoard?: boolean;
  isPublic?: boolean;
  trustedCarrierExternalId?: string;
}

export const updateFilterCounts = async ({
  filtersConfig,
  fieldName,
  filters,
  serverOptions,
  isLoadBoard,
  trustedCarrierExternalId,
}: updateFilterCountsProps): Promise<FilterConfig[]> => {
  const targetFilter = filtersConfig.find((item) => item.name === fieldName);

  if (targetFilter && targetFilter.options) {
    const options = targetFilter.options.map((option) => option.value);
    const requestData = {
      ...serverOptions,
      filters: { ...filters, [fieldName]: options },
    };

    const res = trustedCarrierExternalId
      ? await loadsService.getAllCountForPublic(
          trustedCarrierExternalId,
          requestData,
        )
      : isLoadBoard
        ? await loadsService.getAllCountForLoadBoard(requestData)
        : await loadsService.getAllCount(requestData);

    targetFilter.options = targetFilter.options.map((option) => ({
      ...option,
      count: res[option.value] || 0,
    }));
  }
  return filtersConfig;
};
