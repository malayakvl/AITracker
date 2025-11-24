import type { FilterConfig } from "@components/ui/Filters/filters.interfaces.ts";
import loadsService from "@/services/loads.service.ts";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import { TablePage } from "@components/partials/TablePage";
import React, { useState } from "react";
import type { TableHeader } from "@components/ui/BaseDataTable.tsx";
import InfoBoxCell from "@components/ui/TableCells/InfoBoxCell.tsx";
import DestinationCell from "@components/ui/TableCells/DestinationCell.tsx";
import { DateRangeCell } from "@components/ui/TableCells/DateRangeCell.tsx";
import { Badge } from "@components/ui/Badge.tsx";
import {
  LOAD_STATUS_BADGE_VARIANT,
  LOAD_STATUS_LABELS_BY_VALUE,
} from "@/consts/statuses.const.ts";
import { updateFilterCounts } from "@lib/updateFilterCounts.ts";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import { PanelCreateOrder } from "@components/DashboardSection/panelCreateOrder/PanelCreateOrder.tsx";
import TruckIdOrderCell from "@components/ui/TableCells/truckIdOrderCell.tsx";
import InfoTooltip from "@components/ui/InfoTooltip.tsx";
import orderService from "@/services/order.service.ts";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import { ConfirmPanel } from "@components/ui/ConfirmPanel.tsx";

const LoadBoard = () => {
  const [refresh, setRefresh] = useState(false);
  const [isActiveLoadInfo, setIsActiveLoadInfo] = useState<boolean>(false);
  const [isDeletePanelOpen, setIsDeletePanelOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [loadId, setLoadId] = useState<number | null>(null);
  const [filtersConfig, setFiltersConfig] = useState<FilterConfig[]>([
    {
      name: "truckType",
      label: "Truck Types",
      type: "tabs",
      options: [
        {
          label: "All",
          value: "all",
          variant: "primary400",
          count: 0,
        },
        {
          label: "Van",
          value: "van",
          variant: "primary600",
          count: 0,
        },
        {
          label: "Reefer",
          value: "reefer",
          variant: "warning",
          count: 0,
        },
        {
          label: "Flatbed",
          value: "flatbed",
          variant: "success",
          count: 0,
        },
        {
          label: "Step deck",
          value: "step_decks",
          variant: "success",
          count: 0,
        },
        {
          label: "Lowboy",
          value: "lowboy",
          variant: "success",
          count: 0,
        },
        {
          label: "Containers",
          value: "containers_intermodal",
          variant: "success",
          count: 0,
        },
        {
          label: "Dump",
          value: "dump_hopper",
          variant: "success",
          count: 0,
        },
        {
          label: "Power",
          value: "power_only",
          variant: "success",
          count: 0,
        },
      ],
      defaultValue: "all",
      className:
        "ml-auto xl:w-auto xl:basis-auto lg:basis-[65%] lg:justify-end w-full justify-center md:flex-row flex-col",
    },
    {
      name: "pickUpDate_between",
      placeholder: "Pick Up Date",
      type: "date",
      defaultValue: [],
      mode: "range",
      className: "md:flex-1 w-full",
    },
    {
      name: "deliveryDate_between",
      placeholder: "Delivery Date",
      type: "date",
      defaultValue: [],
      mode: "range",
      className: "flex-1",
    },
  ]);
  const headers: TableHeader<ILoads>[] = [
    {
      title: "LOAD ID",
      value: "loadId",
      sortable: true,
      width: "200px",
      render: (row) => {
        return (
          <TruckIdOrderCell
            title="ID"
            truckId={row.loadId}
            orders={row.orders}
          />
        );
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
    {
      title: "Info",
      value: "info",
      width: "50px",
      render: (row: ILoads) => {
        if (row.orders && row.orders.length) {
          return (
            <InfoTooltip
              comment={row.orders[0].comment}
              price={row.orders[0].cost}
            />
          );
        }
        return null;
      },
    },
    {
      title: "Actions",
      value: "actions",
      width: "50px",
      render: (row: ILoads) => {
        if (!row.orders?.length) {
          return (
            <BaseButton
              onClick={(event) => {
                event.stopPropagation();
                setIsActiveLoadInfo(true);
                setLoadId(row.id);
              }}
              variant="primary-outline"
              size="sm"
            >
              Quote
            </BaseButton>
          );
        }

        if (row.orders.length) {
          return (
            <BaseButton
              variant="danger"
              size="sm"
              onClick={(event) => deleteOrder(event, row)}
            >
              Remove Offer
            </BaseButton>
          );
        }
      },
    },
  ];

  const deleteOrder = async (event: React.MouseEvent, row: ILoads) => {
    event.stopPropagation();
    if (row.orders) {
      setDeleteId(row.orders[0].id);
      setIsDeletePanelOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      if (deleteId) {
        await orderService.delete(deleteId);
        setRefresh((prev) => !prev);
        setDeleteId(null);
        toast.success("Load deleted successfully.");
      }
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  const fetchData = async ({
    serverOptions,
    filters,
  }: {
    serverOptions: any;
    filters: any;
  }) => {
    const filter = await updateFilterCounts({
      filtersConfig,
      fieldName: "truckType",
      filters,
      serverOptions,
      isLoadBoard: true,
    });
    setFiltersConfig(filter);
    return loadsService.getAllForLoadBoard({ ...serverOptions, filters });
  };

  return (
    <>
      <TablePage<ILoads>
        headers={headers}
        filtersConfig={filtersConfig}
        fetchData={fetchData}
        refresh={refresh}
      />
      <PanelCreateOrder
        id={loadId}
        setIsActive={setIsActiveLoadInfo}
        isActive={isActiveLoadInfo}
        refresh={refresh}
        setRefresh={setRefresh}
        className={""}
      />
      <ConfirmPanel
        isActive={isDeletePanelOpen}
        setIsActive={setIsDeletePanelOpen}
        onConfirm={handleConfirmDelete}
        text="Delete offer?"
        subText="Are you sure you want to delete this offer?"
      />
    </>
  );
};

export default LoadBoard;
