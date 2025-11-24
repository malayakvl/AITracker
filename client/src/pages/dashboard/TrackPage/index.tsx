import type { TableHeader } from "@components/ui/BaseDataTable.tsx";
import React, { useState } from "react";
import { TablePage } from "@components/partials/TablePage";
import { PencilIcon } from "@components/icons/PencilIcon.tsx";
import { TrashIcon } from "@components/icons/TrashIcon.tsx";
import Dropdown from "@components/ui/Dropdown.tsx";
import { DotsVerticalIcon } from "@components/icons/DotsVerticalIcon.tsx";
import { ConfirmPanel } from "@components/ui/ConfirmPanel.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { PlusIcon } from "@components/icons/plus.tsx";
import { Badge } from "@components/ui/Badge.tsx";
import {
  TRUCK_TYPE_BADGE_VARIANT,
  TRUCK_TYPES_GROUP_KEYS,
  TRUCK_TYPES_GROUP_LABEL_BY_KEY,
  TRUCK_TYPES_GROUP_VARIANT,
  TRUCK_TYPES_LABELS_BY_VALUE,
} from "@/consts/truckTypes.const.ts";
import type { ITruck } from "@/services/truck.service.interfaces.ts";
import { PanelWithTrackForm } from "@components/DashboardSection/PanelWithTrackForm.tsx";
import truckService from "@/services/truck.service.ts";
import type {
  FilterConfig,
  FilterVariantType,
} from "@components/ui/Filters/filters.interfaces.ts";
import { TRUCK_EQUIPMENT } from "@/consts/truckEquipment.const.ts";

const TrackTable = () => {
  const [refresh, setRefresh] = useState(false);
  const [isDeletePanelOpen, setIsDeletePanelOpen] = useState<boolean>(false);
  const [isCreatePanelOpen, setIsCreatePanelOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [updatedId, setUpdatedId] = useState<number | null>(null);

  const [filtersConfig, setFiltersConfig] = useState<FilterConfig[]>([
    {
      name: "equipment",
      placeholder: "Equipment",
      type: "select",
      options: TRUCK_EQUIPMENT,
      className: "md:flex-1 w-full",
    },
    {
      name: "truckType",
      label: "Truck Type",
      type: "tabs",
      options: [
        ...Object.values(TRUCK_TYPES_GROUP_KEYS).map((truckTypeGroup) => {
          return {
            label: TRUCK_TYPES_GROUP_LABEL_BY_KEY[truckTypeGroup],
            value: truckTypeGroup,
            variant: TRUCK_TYPES_GROUP_VARIANT[
              truckTypeGroup
            ] as FilterVariantType,
            count: 0,
          };
        }),
      ],
      defaultValue: "all",
      className:
        "ml-auto xl:w-auto xl:basis-auto lg:basis-[65%] lg:justify-end w-full justify-center md:flex-row flex-col",
    },
  ]);

  const headers: TableHeader<ITruck>[] = [
    {
      title: "Truck Number",
      value: "truckNumber",
      width: "300px",
    },
    {
      title: "Driver",
      value: "driver",
      sortable: true,
      width: "200px",
      render: (row) => {
        return (
          <div className="flex items-center">
            <h6 className="text-sm text-black">
              {row.driver
                ? row.driver.firstName + " " + row.driver.lastName
                : "Unknown"}
            </h6>
          </div>
        );
      },
    },
    {
      title: "Type",
      value: "type",
      sortable: true,
      width: "200px",
      render: (row) => {
        return (
          <Badge variant={TRUCK_TYPE_BADGE_VARIANT[row.truckType]}>
            {TRUCK_TYPES_LABELS_BY_VALUE[row.truckType] || "Unknown"}
          </Badge>
        );
      },
    },
    {
      title: "Truck VIN",
      value: "truckVin",
      sortable: true,
      width: "200px",
      render: (row) => <h6 className="text-sm text-black">{row.truckVin}</h6>,
    },
    {
      title: "Trailer Number",
      value: "trailerNumber",
      sortable: true,
      width: "200px",
      render: (row) => (
        <h6 className="text-sm text-black">{row.trailerNumber}</h6>
      ),
    },
    {
      title: "Year",
      value: "yearOfIssue",
      sortable: true,
      width: "120px",
      render: (row) => (
        <h6 className="text-sm text-black">{row.yearOfIssue}</h6>
      ),
    },
    {
      title: "Make",
      value: "make",
      sortable: true,
      width: "150px",
      render: (row) => <h6 className="text-sm text-black">{row.make}</h6>,
    },
    {
      title: "Weight",
      value: "weight",
      sortable: true,
      width: "100px",
      render: (row) => <h6 className="text-sm text-black">{row.weight} kg</h6>,
    },
    {
      title: "Actions",
      value: "actions",
      width: "50px",
      render: (row) => {
        const items = [
          {
            label: "Edit",
            icon: <PencilIcon />,
            onClickHandler: (e: React.MouseEvent) => editHandler(e, row.id),
          },
          {
            label: "Delete",
            icon: <TrashIcon width={24} height={24} />,
            className: "text-danger-300",
            onClickHandler: (e: React.MouseEvent) => deleteHandler(e, row.id),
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
  ];

  const editHandler = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setUpdatedId(id);
    setIsCreatePanelOpen(true);
  };

  const deleteHandler = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setDeleteId(id);
    setIsDeletePanelOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      if (deleteId) {
        await truckService.delete(deleteId);
        setRefresh((prev) => !prev);
        setDeleteId(null);
        toast.success("Track deleted successfully.");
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
    const filtersForCount = { ...filters };
    if (filtersForCount.truckType) {
      delete filtersForCount.truckType;
    }
    const counts = await truckService.count({
      search: serverOptions.search,
      filters: filtersForCount,
    });
    setFiltersConfig((prevState) => {
      return prevState.map((filter) => {
        if (filter.name === "truckType") {
          return {
            ...filter,
            options: filter.options!.map((opt) => {
              return { ...opt, count: counts[opt.value] ?? 0 };
            }),
          };
        }
        return filter;
      });
    });
    return truckService.getAll({ ...serverOptions, filters });
  };

  return (
    <>
      <TablePage<ITruck>
        headers={headers}
        fetchData={fetchData}
        filtersConfig={filtersConfig}
        refresh={refresh}
        renderActions={
          <BaseButton
            size="xs"
            variant="primary"
            onClick={() => setIsCreatePanelOpen(true)}
          >
            <IconCustom icon={PlusIcon} size={20} />
          </BaseButton>
        }
      />
      <ConfirmPanel
        isActive={isDeletePanelOpen}
        setIsActive={setIsDeletePanelOpen}
        onConfirm={handleConfirmDelete}
        text="Delete current truck?"
        subText="Are you sure you want to delete this current truck?"
      />
      <PanelWithTrackForm
        isActive={isCreatePanelOpen}
        setIsActive={setIsCreatePanelOpen}
        setRefresh={setRefresh}
        itemId={updatedId}
        setItemId={setUpdatedId}
      />
    </>
  );
};

export default TrackTable;
