import type { TableHeader } from "@components/ui/BaseDataTable.tsx";
import React, { useState } from "react";
import type { ITrustedCarrier } from "@/services/trustedCarrier.service.interfaces.js";
import { TablePage } from "@components/partials/TablePage";
import { PencilIcon } from "@components/icons/PencilIcon.tsx";
import { TrashIcon } from "@components/icons/TrashIcon.tsx";
import Dropdown from "@components/ui/Dropdown.tsx";
import { DotsVerticalIcon } from "@components/icons/DotsVerticalIcon.tsx";
import trustedCarrierService from "@/services/trustedCarrier.service.ts";
import { ConfirmPanel } from "@components/ui/ConfirmPanel.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { PlusIcon } from "@components/icons/plus.tsx";
import { PanelWithTrustedCarrierForm } from "@components/DashboardSection/PanelWithTrustedCarrierForm.tsx";
import { formatPhone } from "@lib/formatPhone.lib.ts";

const TrustedCarrier = () => {
  const [refresh, setRefresh] = useState(false);
  const [isDeletePanelOpen, setIsDeletePanelOpen] = useState<boolean>(false);
  const [isCreatePanelOpen, setIsCreatePanelOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [updatedId, setUpdatedId] = useState<number | null>(null);

  const headers: TableHeader<ITrustedCarrier>[] = [
    {
      title: "First Name",
      value: "firstName",
      sortable: true,
      width: "200px",
    },
    {
      title: "Last Name",
      value: "lastName",
      sortable: true,
      width: "200px",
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
      title: "Company",
      value: "companyName",
      sortable: true,
      width: "200px",
    },
    {
      title: "Created At",
      value: "createdAt",
      sortable: true,
      width: "200px",
    },
    {
      title: "Updated At",
      value: "updatedAt",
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
        await trustedCarrierService.delete(deleteId);
        setRefresh((prev) => !prev);
        setDeleteId(null);
        toast.success("Trusted carrier deleted successfully.");
      }
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  const fetchData = async ({
    serverOptions,
  }: {
    serverOptions: any;
    filters: any;
  }) => {
    return trustedCarrierService.getAll({ ...serverOptions });
  };

  return (
    <>
      <TablePage<ITrustedCarrier>
        headers={headers}
        fetchData={fetchData}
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
        text="Delete carrier?"
        subText="Are you sure you want to delete this trusted carrier?"
      />
      <PanelWithTrustedCarrierForm
        isActive={isCreatePanelOpen}
        setIsActive={setIsCreatePanelOpen}
        setRefresh={setRefresh}
        itemId={updatedId}
        setItemId={setUpdatedId}
      />
    </>
  );
};

export default TrustedCarrier;
