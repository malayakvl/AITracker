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
import type { IUser } from "@/services/user.service.interfaces.ts";
import { PanelWithUserCreateForm } from "@components/DashboardSection/PanelWithUserCreateForm.tsx";
import userService from "@/services/user.service.ts";
import { Badge } from "@components/ui/Badge.tsx";
import {
  ROLE_BADGE_VARIANT,
  ROLE_LABELS,
  ROLES,
} from "@/consts/roles.const.ts";
import { ToggleSwitch } from "@components/ui/ToggleSwitch.tsx";
import type {
  FilterConfig,
  FilterVariantType,
} from "@components/ui/Filters/filters.interfaces.ts";
import { Avatar } from "@components/ui/Avatar.tsx";
import { formatPhone } from "@lib/formatPhone.lib.ts";

const UserTable = () => {
  const [refresh, setRefresh] = useState(false);
  const [isDeletePanelOpen, setIsDeletePanelOpen] = useState<boolean>(false);
  const [isSuspensePanelOpen, setIsSuspensePanelOpen] =
    useState<boolean>(false);
  const [isCreatePanelOpen, setIsCreatePanelOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [updatedUser, setUpdatedUser] = useState<IUser | null>(null);
  const [suspenseUser, setSuspenseUser] = useState<IUser | null>(null);

  const [filtersConfig, setFiltersConfig] = useState<FilterConfig[]>([
    {
      name: "roles.name",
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
          .filter((role) => role !== ROLES.BROKER && role !== ROLES.SUPER_ADMIN)
          .map((roleValue) => {
            return {
              label: ROLE_LABELS[roleValue],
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
      name: "isActive",
      placeholder: "User Status",
      type: "select",
      options: [
        { label: "Active", value: "1" },
        { label: "Suspend", value: "0" },
      ],
      className: "md:flex-1 w-full",
    },
  ]);

  const headers: TableHeader<IUser>[] = [
    {
      title: "User",
      value: "user",
      width: "300px",
      render: (row) => {
        return (
          <>
            {row && (
              <div className="flex items-center">
                <Avatar
                  user={row}
                  width={"40px"}
                  height={"40px"}
                  fontSize={"20px"}
                />
                <div className="ml-3">
                  <h6 className="text-sm font-medium text-black leading-5">
                    {row.firstName} {row.lastName}
                  </h6>
                  <span className="text-sm text-gray-600 text-black">
                    {row.roles[0]?.name}
                  </span>
                </div>
              </div>
            )}
          </>
        );
      },
    },
    {
      title: "Suspend user",
      value: "isActive",
      sortable: true,
      width: "200px",
      render: (row) => {
        return (
          <>
            <ToggleSwitch
              value={row.isActive}
              onChange={() => {
                setIsSuspensePanelOpen(true);
                setSuspenseUser(row);
              }}
            />
          </>
        );
      },
    },
    {
      title: "Email",
      value: "email",
      sortable: true,
      width: "200px",
    },
    {
      title: "Phone",
      value: "phone",
      sortable: true,
      width: "200px",
      render: (row) => <span>{formatPhone(row.phone)}</span>,
    },
    {
      title: "Role",
      value: "role",
      width: "200px",
      render: (row) => {
        return (
          <div className="flex items-center">
            {row.roles.map((role) => (
              <Badge key={role.id} variant={ROLE_BADGE_VARIANT[role.name]}>
                {ROLE_LABELS[role.name] ?? role ?? "Unknown"}
              </Badge>
            ))}
          </div>
        );
      },
    },
    {
      title: "Registration date",
      value: "createdAt",
      sortable: true,
      width: "200px",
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
            onClickHandler: (e: React.MouseEvent) => editHandler(e, row),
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

  const editHandler = (e: React.MouseEvent, user: IUser) => {
    e.stopPropagation();
    setIsCreatePanelOpen(true);
    setUpdatedUser(user);
  };

  const deleteHandler = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setDeleteId(id);
    setIsDeletePanelOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      if (deleteId) {
        await userService.delete(deleteId);
        setRefresh((prev) => !prev);
        setDeleteId(null);
        toast.success("User deleted successfully.");
      }
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  const handleConfirmSuspense = async () => {
    try {
      if (suspenseUser) {
        await userService.update(suspenseUser.id, {
          isActive: !suspenseUser.isActive,
        });
        setSuspenseUser(null);
      }
      setRefresh((prev) => !prev);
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
    const counts = await userService.count({ ...serverOptions, filters });
    setFiltersConfig((prevState) => {
      return prevState.map((filter) => {
        if (filter.name === "roles.name") {
          const total = Object.values(counts).reduce(
            (acc, val) => acc + val,
            0,
          );

          return {
            ...filter,
            options: filter.options!.map((opt) => {
              if (opt.value === "all") {
                return { ...opt, count: total };
              }
              return { ...opt, count: counts[opt.value] ?? 0 };
            }),
          };
        }
        return filter;
      });
    });
    return userService.getAll({ ...serverOptions, filters });
  };

  return (
    <>
      <TablePage<IUser>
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
        text="Delete current user?"
        subText="Are you sure you want to delete this current user?"
      />
      <ConfirmPanel
        isActive={isSuspensePanelOpen}
        setIsActive={setIsSuspensePanelOpen}
        onConfirm={handleConfirmSuspense}
        text={`${suspenseUser?.isActive ? "Suspense" : "Active"} current user?`}
        subText={`Are you sure you want to ${suspenseUser?.isActive ? " set suspense" : " set active"} this current user?`}
        confirmButtonText={`${suspenseUser?.isActive ? "Suspense" : "Active"}`}
      />
      <PanelWithUserCreateForm
        isActive={isCreatePanelOpen}
        setIsActive={(val) => {
          setIsCreatePanelOpen(val);
          if (!val) {
            setUpdatedUser(null);
          }
        }}
        setRefresh={setRefresh}
        updatedUserId={updatedUser?.id}
      />
    </>
  );
};

export default UserTable;
