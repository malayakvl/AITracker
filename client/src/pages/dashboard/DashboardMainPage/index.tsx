import React, { useState } from "react";
import { type TableHeader } from "@components/ui/BaseDataTable.tsx";
import { PanelWithLoadCreateForm } from "@components/DashboardSection/PanelWithLoadCreateForm.tsx";
import { TablePage } from "@components/partials/TablePage";
import type { FilterConfig } from "@components/ui/Filters/filters.interfaces.ts";
import Dropdown from "@components/ui/Dropdown.tsx";
import { DotsVerticalIcon } from "@components/icons/DotsVerticalIcon.tsx";
import { useUserRoles } from "@/hooks/useUserRoles.tsx";
import { ROLES } from "@/consts/roles.const.ts";
import { PencilIcon } from "@components/icons/PencilIcon.tsx";
import { ConfirmPanel } from "@components/ui/ConfirmPanel.tsx";
import { TrashIcon } from "@components/icons/TrashIcon.tsx";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import loadsService from "@/services/loads.service.ts";
import InfoBoxCell from "@components/ui/TableCells/InfoBoxCell.tsx";
import { DateRangeCell } from "@components/ui/TableCells/DateRangeCell.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import { Badge } from "@components/ui/Badge.tsx";
import {
  LOAD_STATUS_BADGE_VARIANT,
  LOAD_STATUS_LABELS_BY_VALUE,
} from "@/consts/statuses.const.ts";
import { useNavigate, useParams, generatePath } from "react-router-dom";
import { ROUTES } from "@/consts/routes.const.ts";
import { updateFilterCounts } from "@lib/updateFilterCounts.ts";
import { TruckPanel } from "@components/DashboardSection/TruckPanel.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { PlusIcon } from "@components/icons/plus.tsx";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import type { IUser } from "@/services/user.service.interfaces.ts";
import userService from "@/services/user.service.ts";
import { TRUCK_TYPES_LABELS_BY_VALUE } from "@/consts/truckTypes.const.ts";
import DestinationCellV2 from "@components/ui/TableCells/DestinationCellV2.tsx";

interface LoadDetailsPageProps {
  isPublic?: boolean;
}

const DashboardMainPage = ({ isPublic = false }: LoadDetailsPageProps) => {
  const userRoles = useUserRoles();
  const navigate = useNavigate();
  const { trustedCarrierExternalId } = useParams();
  const [isDeletePanelOpen, setIsDeletePanelOpen] = useState<boolean>(false);
  const [isCreateLoadPanelOpen, setCreateLoadPanelOpen] =
    useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [refresh, setRefresh] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<IUser>();
  const [filtersConfig, setFiltersConfig] = useState<FilterConfig[]>([
    {
      name: "status",
      label: "Status",
      type: "tabs",
      options: [
        {
          label: "All",
          value: "all",
          variant: "primary400",
          count: 0,
        },
        {
          label: "Quotes",
          value: "waiting",
          variant: "primary600",
          count: 0,
        },
        {
          label: "Active loads",
          value: "in_transit",
          variant: "warning",
          count: 0,
        },
        {
          label: "Delivered",
          value: "delivered",
          variant: "success",
          count: 0,
        },
        {
          label: "Success",
          value: "success",
          variant: "success",
          count: 0,
        },
        {
          label: "Cancelled",
          value: "cancelled",
          variant: "warning",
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

  const isDispatcher = [ROLES.DISPATCHER, ROLES.ADMIN].some((role) =>
    userRoles.includes(role),
  );
  const isBroker = userRoles.includes(ROLES.BROKER);
  const isSuperAdmin = userRoles.includes(ROLES.SUPER_ADMIN);

  const headers: TableHeader<ILoads>[] = [
    ...(!isSuperAdmin
      ? [
          {
            title: "LOAD ID",
            value: "loadId",
            sortable: true,
            width: "200px",
            render: (row: ILoads) => {
              return <InfoBoxCell title="ID" value={row.loadId} />;
            },
          },
        ]
      : []),
    ...(isBroker
      ? [
          {
            title: "Offers",
            value: "orders",
            width: "50px",
            render: (row: ILoads) => {
              return row.orders?.length ? (
                <Badge variant="danger">{row.orders?.length}</Badge>
              ) : null;
            },
          },
        ]
      : []),
    {
      title: "DESTINATION",
      value: "destination",
      width: "200px",
      render: (row) => {
        return (
          <DestinationCellV2
            data={{
              deliveryCity: row.deliveryCity,
              deliveryPolitical: row.deliveryPolitical,
              mileage: row.mileage,
              pickUpPolitical: row.pickUpPolitical,
              pickUpCity: row.pickUpCity,
            }}
          />
        );
      },
    },
    {
      title: isSuperAdmin ? "COST RANGE" : "COST",
      value: "rate",
      render: (row) => {
        return <InfoBoxCell title={"$" + row.rate} />;
      },
    },
    ...(!isSuperAdmin
      ? [
          {
            title: "PICK-UP/DELIVERY DATE",
            value: "pickUpDate",
            width: "230px",
            render: (row: ILoads) => {
              return (
                <DateRangeCell from={row.pickUpDate} to={row.deliveryDate} />
              );
            },
          },
        ]
      : []),
    ...(!isSuperAdmin
      ? [
          {
            title: "COMMODITY/WEIGHT",
            value: "commodity",
            render: (row: ILoads) => {
              return (
                <InfoBoxCell title={row.commodity} value={row.weight + " lb"} />
              );
            },
          },
        ]
      : []),
    ...(isSuperAdmin
      ? [
          {
            title: "DRIVER/TRUCK",
            value: "driver",
            render: (row: ILoads) => {
              const truckType =
                TRUCK_TYPES_LABELS_BY_VALUE[row.truckType] || "Unknown";
              const driver = row.driver
                ? `${row.driver?.firstName} ${row.driver?.lastName}`
                : "None";
              return <InfoBoxCell title={driver} value={truckType} />;
            },
          },
        ]
      : []),
    ...(isSuperAdmin
      ? [
          {
            title: "CLIENT/# ORDER",
            value: "customerFirstName",
            render: (row: ILoads) => {
              return (
                <InfoBoxCell
                  title={`${row.customerFirstName} ${row.customerLastName}`}
                  value={
                    row.orders?.length
                      ? row.orders.map((order) => `#${order.id}`).join(", ")
                      : ""
                  }
                />
              );
            },
          },
        ]
      : []),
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
    ...(!isPublic && !isSuperAdmin
      ? [
          {
            title: "Actions",
            value: "actions",
            width: "50px",
            render: (row: ILoads) => {
              const items = [
                ...(isDispatcher
                  ? [
                      {
                        label: "Edit",
                        icon: <PencilIcon />,
                        onClickHandler: (e: React.MouseEvent) =>
                          editHandler(e, row.id),
                      },
                    ]
                  : [
                      {
                        label: "Edit",
                        icon: <PencilIcon />,
                        onClickHandler: (e: React.MouseEvent) =>
                          editHandler(e, row.id),
                      },
                    ]),
                {
                  label: "Delete",
                  icon: <TrashIcon width={24} height={24} />,
                  className: "text-danger-300",
                  onClickHandler: (e: React.MouseEvent) =>
                    deleteHandler(e, row.id),
                },
              ];
              return (
                <Dropdown
                  menuClassName="w-[138px] mt-[8px] rounded-[12px] px-[7px] py-[8px] border"
                  menuItemClassName="px-[10px] py-[5px]"
                  label={<DotsVerticalIcon />}
                  items={items}
                />
              );
            },
          },
        ]
      : []),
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
      ...(trustedCarrierExternalId && { trustedCarrierExternalId }),
    });
    setFiltersConfig(filter);
    return isPublic && trustedCarrierExternalId
      ? await loadsService.getAllForPublic(trustedCarrierExternalId, {
          ...serverOptions,
          filters,
        })
      : await loadsService.getAll({ ...serverOptions, filters });
  };

  const handleRowClick = (_e: React.MouseEvent, row: ILoads) => {
    if (isSuperAdmin) {
      navigate(ROUTES.LOAD_ORDER + "/" + row.id, { replace: false });
      return;
    }
    if (isPublic && trustedCarrierExternalId) {
      const fullPath = generatePath(ROUTES.TRUSTED_CARRIER_LOAD, {
        trustedCarrierExternalId,
        id: String(row.id),
      });

      navigate("/" + fullPath, { replace: false });
    } else {
      navigate(ROUTES.LOAD_BOARD + "/" + row.id, { replace: false });
    }
  };

  const editHandler = (e: React.MouseEvent, _id: number) => {
    e.stopPropagation();
  };

  const deleteHandler = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setDeleteId(id);
    setIsDeletePanelOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      if (deleteId) {
        await loadsService.delete(deleteId);
        setRefresh((prev) => !prev);
        setDeleteId(null);
        toast.success("Load deleted successfully.");
      }
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  const handleDriver = (driver: IUser) => {
    setSelectedDriver(driver);
    setCreateLoadPanelOpen(true);
  };

  return (
    <div
      className={`${isDispatcher ? "lg:grid-cols-3" : ""} grid grid-cols-1 gap-[16px]`}
    >
      <div className={`${isDispatcher ? "col-span-2" : "col-span-1"}`}>
        <TablePage<ILoads>
          headers={headers}
          filtersConfig={filtersConfig}
          fetchData={fetchData}
          refresh={refresh}
          renderActions={
            <>
              {isBroker && (
                <BaseButton
                  size="xs"
                  variant="primary"
                  onClick={() => setCreateLoadPanelOpen(true)}
                >
                  <IconCustom icon={PlusIcon} size={20} />
                </BaseButton>
              )}
            </>
          }
          onRowClick={handleRowClick}
        />
      </div>
      {isDispatcher && !isPublic && (
        <div className="col-span-1">
          <div className="filter-table bg-white border rounded-[8px] p-[24px] gap-[15px]">
            <h5 className="mb-[16px]">Trucks Available</h5>
            <TruckPanel
              handleDriver={handleDriver}
              refresh={refresh}
              fetch={userService.getDriversAvailable}
            />
          </div>
        </div>
      )}
      {!isPublic && (
        <>
          <PanelWithLoadCreateForm
            isActive={isCreateLoadPanelOpen}
            setIsActive={setCreateLoadPanelOpen}
            setRefresh={setRefresh}
            defaultParameters={{
              driverId: selectedDriver?.id || null,
              truckType: selectedDriver?.truck?.truckType || "",
            }}
          />
          <ConfirmPanel
            isActive={isDeletePanelOpen}
            setIsActive={setIsDeletePanelOpen}
            onConfirm={handleConfirmDelete}
            text="Delete Load?"
            subText="Are you sure you want to delete this load?"
          />
        </>
      )}
    </div>
  );
};

export default DashboardMainPage;
