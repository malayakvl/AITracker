import type { FilterConfig } from "@components/ui/Filters/filters.interfaces.ts";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import type { TableHeader } from "@components/ui/BaseDataTable.tsx";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import InfoBoxCell from "@components/ui/TableCells/InfoBoxCell.tsx";
import DestinationCell from "@components/ui/TableCells/DestinationCell.tsx";
import { DateRangeCell } from "@components/ui/TableCells/DateRangeCell.tsx";
import { Badge } from "@components/ui/Badge.tsx";
import {
  LOAD_STATUS_BADGE_VARIANT,
  LOAD_STATUS_LABELS_BY_VALUE,
} from "@/consts/statuses.const.ts";
import loadsService from "@/services/loads.service.ts";
import { TablePage } from "@components/partials/TablePage";
import { ROUTES } from "@/consts/routes.const.ts";
import { updateFilterCounts } from "@lib/updateFilterCounts.ts";

const LoadArchive = () => {
  const navigate = useNavigate();
  const [refresh] = useState(false);
  const [filtersConfig, setFiltersConfig] = useState<FilterConfig[]>([
    {
      name: "status",
      label: "Status",
      type: "tabs",
      options: [
        {
          label: "All",
          value: "all-finished",
          variant: "primary400",
          count: 0,
        },
        {
          label: "Finished",
          value: "success",
          variant: "primary600",
          count: 0,
        },
        {
          label: "Cancelled",
          value: "cancelled",
          variant: "warning",
          count: 0,
        },
      ],
      defaultValue: "all-finished",
      className:
        "ml-auto xl:w-auto xl:basis-auto lg:basis-[65%] lg:justify-end w-full justify-center md:flex-row flex-col",
    },
    {
      name: "pickUpDate_between",
      placeholder: "Pick Up Date",
      type: "date",
      defaultValue: [],
      mode: "range",
      className: "xl:basis-[15%] md:flex-1 w-full",
    },
    {
      name: "deliveryDate_between",
      placeholder: "Delivery Date",
      type: "date",
      defaultValue: [],
      mode: "range",
      className: "xl:basis-[15%] flex-1",
    },
  ]);
  const headers: TableHeader<ILoads>[] = [
    {
      title: "LOAD ID",
      value: "loadId",
      sortable: true,
      width: "200px",
      render: (row) => {
        return <InfoBoxCell title="ID" value={row.loadId} />;
      },
    },
    {
      title: "DESTINATION",
      value: "destination",
      width: "200px",
      render: (row) => {
        return (
          <DestinationCell
            data={{
              deliveryCity: row.deliveryCity,
              deliveryPolitical: row.deliveryPolitical,
              rate: row.rate,
              mileage: row.mileage,
              pickUpPolitical: row.pickUpPolitical,
              pickUpCity: row.pickUpCity,
            }}
          />
        );
      },
    },
    {
      title: "COST",
      value: "rate",
      render: (row) => {
        return <InfoBoxCell title={"$" + row.rate} />;
      },
    },
    {
      title: "PICK-UP/DELIVERY DATE",
      value: "pickUpDate",
      width: "230px",
      render: (row) => {
        return <DateRangeCell from={row.pickUpDate} to={row.deliveryDate} />;
      },
    },
    {
      title: "COMMODITY/WEIGHT",
      value: "commodity",
      render: (row) => {
        return <InfoBoxCell title={row.commodity} value={row.weight + " lb"} />;
      },
    },
    {
      title: "STATUS",
      value: "status",
      sortable: true,
      render: (row) => {
        return (
          <Badge variant={LOAD_STATUS_BADGE_VARIANT[row.status]}>
            {LOAD_STATUS_LABELS_BY_VALUE[row.status] || row.status || "Unknown"}
          </Badge>
        );
      },
    },
  ];

  const fetchData = async ({
    serverOptions,
    filters,
  }: {
    serverOptions: any;
    filters: any;
  }) => {
    const filter = await updateFilterCounts({
      filtersConfig,
      fieldName: "status",
      filters,
      serverOptions,
    });
    setFiltersConfig(filter);
    return loadsService.getAll({ ...serverOptions, filters });
  };

  const handleRowClick = (_e: React.MouseEvent, row: ILoads) => {
    navigate(ROUTES.LOAD_BOARD + "/" + row.id, { replace: false });
  };

  return (
    <TablePage<ILoads>
      headers={headers}
      filtersConfig={filtersConfig}
      fetchData={fetchData}
      refresh={refresh}
      onRowClick={handleRowClick}
    />
  );
};

export default LoadArchive;
