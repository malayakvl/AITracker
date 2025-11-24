import type { TableHeader } from "@components/ui/BaseDataTable.tsx";
import React, { useState } from "react";
import { TablePage } from "@components/partials/TablePage";
import companyService from "@/services/company.service.ts";
import { ToggleSwitch } from "@components/ui/ToggleSwitch.tsx";
import type { ICompany } from "@/services/company.service.interfaces.ts";
import { DateTime } from "luxon";
import type {
  FilterConfig,
  FilterVariantType,
} from "@components/ui/Filters/filters.interfaces.ts";
import { ConfirmPanel } from "@components/ui/ConfirmPanel.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import { TrashIcon } from "@components/icons/TrashIcon.tsx";
import Dropdown from "@components/ui/Dropdown.tsx";
import { DotsVerticalIcon } from "@components/icons/DotsVerticalIcon.tsx";
import { Badge } from "@components/ui/Badge.tsx";
import {
  ROLE_BADGE_VARIANT,
  ROLES,
  ROLES_VALUES,
} from "@/consts/roles.const.ts";
import { formatPhone } from "@lib/formatPhone.lib.ts";

const CompanyPage = () => {
  const [refresh, setRefresh] = useState(false);
  const [isDeletePanelOpen, setIsDeletePanelOpen] = useState<boolean>(false);
  const [isBlockPanelOpen, setIsBlockPanelOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [blockedCompany, setBlockedCompany] = useState<ICompany | null>(null);

  const [filtersConfig, setFiltersConfig] = useState<FilterConfig[]>([
    {
      name: "users.roles.name",
      label: "Roles",
      type: "tabs",
      options: [
        {
          label: "All",
          value: "all",
          variant: "primary400" as FilterVariantType,
          count: 0,
        },
        ...Object.values(ROLES)
          .filter((role) => role === ROLES.BROKER || role === ROLES.ADMIN)
          .map((roleValue) => {
            return {
              label: ROLES_VALUES[roleValue],
              value: roleValue,
              variant: ROLE_BADGE_VARIANT[roleValue] as FilterVariantType,
              count: 0,
            };
          }),
      ],
      defaultValue: "all",
      className:
        "ml-auto xl:w-auto xl:basis-auto lg:basis-[65%] lg:justify-end w-full justify-center md:flex-row flex-col",
    },
    {
      name: "createdAt_between",
      placeholder: "Registration date",
      type: "date",
      defaultValue: [],
      mode: "range",
      className: "md:flex-1 w-full",
    },
    {
      name: "isBlock",
      placeholder: "Company Status",
      type: "select",
      options: [
        { label: "Block", value: "1" },
        { label: "Active", value: "0" },
      ],
      className: "md:flex-1 w-full",
    },
  ]);

  const headers: TableHeader<ICompany>[] = [
    {
      title: "#",
      value: "id",
      width: "100px",
      sortable: true,
    },
    {
      title: "Registration date",
      value: "createdAt",
      width: "180px",
      sortable: true,
      render: (row) => {
        const date = DateTime.fromISO(row.createdAt);

        return <span>{date.toFormat("MMM d, yyyy")}</span>;
      },
    },
    {
      title: "Company",
      value: "role",
      width: "200px",
      render: (row) => {
        return (
          <div className="flex items-center">
            {row.roles.map((role, index) => {
              if (
                !role?.name ||
                (role.name !== ROLES.BROKER && role.name !== ROLES.ADMIN)
              )
                return;

              return (
                <Badge
                  key={role.id + index}
                  variant={ROLE_BADGE_VARIANT[role.name]}
                >
                  {ROLES_VALUES[role.name] ?? role ?? "Unknown"}
                </Badge>
              );
            })}
          </div>
        );
      },
    },
    {
      title: "Blocked",
      value: "isBlock",
      sortable: true,
      width: "100px",
      render: (row) => (
        <ToggleSwitch
          value={row.isBlock}
          onChange={() => {
            setIsBlockPanelOpen(true);
            setBlockedCompany(row);
          }}
        />
      ),
    },
    {
      title: "Company name",
      value: "name",
      width: "250px",
    },
    {
      title: "MC#",
      value: "mcNumber",
      width: "150px",
    },
    {
      title: "Full Name",
      value: "fullName",
      width: "200px",
      render: (row) => <span>{`${row.firstName} ${row.lastName}`}</span>,
    },
    {
      title: "Phone",
      value: "phone",
      width: "150px",
      render: (row) => <span>{formatPhone(row.phone)}</span>,
    },
    {
      title: "Email",
      value: "email",
      width: "200px",
    },
    {
      title: "Drivers",
      value: "driverCount",
      width: "100px",
      render: (row) => <span>{`${row.driverCount || 0}`}</span>,
    },
    {
      title: "Dispatchers",
      value: "dispatcherCount",
      width: "100px",
      render: (row) => <span>{`${row.dispatcherCount || 0}`}</span>,
    },
    {
      title: "Actions",
      value: "actions",
      width: "50px",
      render: (row) => {
        const items = [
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

  const fetchData = async ({
    serverOptions,
    filters,
  }: {
    serverOptions: any;
    filters: any;
  }) => {
    const counts = await companyService.count({ ...serverOptions, filters });
    setFiltersConfig((prevState) => {
      return prevState.map((filter) => {
        if (filter.name === "users.roles.name") {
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
    return companyService.getAll({ ...serverOptions, filters });
  };

  const deleteHandler = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setDeleteId(id);
    setIsDeletePanelOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      if (deleteId) {
        await companyService.delete(deleteId);
        setRefresh((prev) => !prev);
        setDeleteId(null);
        toast.success("Company deleted successfully.");
      }
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  const handleConfirmSuspense = async () => {
    try {
      if (blockedCompany) {
        await companyService.update(blockedCompany.id, {
          isBlock: !blockedCompany.isBlock,
        });
        setBlockedCompany(null);
      }
      setRefresh((prev) => !prev);
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  return (
    <>
      <TablePage<ICompany>
        headers={headers}
        fetchData={fetchData}
        filtersConfig={filtersConfig}
        refresh={refresh}
      />
      <ConfirmPanel
        isActive={isDeletePanelOpen}
        setIsActive={setIsDeletePanelOpen}
        onConfirm={handleConfirmDelete}
        text="Delete current company?"
        subText="Are you sure you want to delete this current company?"
      />
      <ConfirmPanel
        isActive={isBlockPanelOpen}
        setIsActive={setIsBlockPanelOpen}
        onConfirm={handleConfirmSuspense}
        text={`${!blockedCompany?.isBlock ? "Block" : "Active"} current company?`}
        subText={`Are you sure you want to ${!blockedCompany?.isBlock ? " set block" : " set active"} this current company?`}
        confirmButtonText={`${!blockedCompany?.isBlock ? "Blocked" : "Active"}`}
      />
    </>
  );
};

export default CompanyPage;
