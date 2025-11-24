import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import loadsService from "@/services/loads.service.ts";
import orderService from "@/services/order.service.ts";
import { toast } from "react-toastify";
import { TabLoadDetails } from "@components/LoadDetailsPage/TabLoadDetails.tsx";
import { ROUTES } from "@/consts/routes.const.ts";
import IconCustom from "@components/ui/IconCustom.tsx";
import { LeftArrowIcon } from "@components/icons/LeftArrowIcon.tsx";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import type { IOrder } from "@/services/order.service.interfaces.ts";
import type { TableHeader } from "@components/ui/BaseDataTable.tsx";
import { DateTime } from "luxon";
import { TablePage } from "@components/partials/TablePage";
import type { FilterConfig } from "@components/ui/Filters/filters.interfaces.ts";
import { updateFilterCounts } from "@lib/updateFilterCounts.ts";
import InfoBoxCell from "@components/ui/TableCells/InfoBoxCell.tsx";
import { MyCheckIcon } from "@components/icons/check.tsx";
import type { IFindAll } from "@/services/abstract/base.service.interfaces.ts";
import { formatPhone } from "@lib/formatPhone.lib.ts";

const LoadOrderPage = () => {
  const { id } = useParams();
  const [load, setLoad] = useState<ILoads>();
  const [refresh] = useState(false);
  const navigate = useNavigate();

  const [filtersConfig, setFiltersConfig] = useState<FilterConfig[]>([
    {
      name: "createdAt_between",
      placeholder: "Date",
      type: "date",
      defaultValue: [],
      mode: "range",
      className: "xl:basis-[15%] md:flex-1 w-full",
    },
  ]);

  const headers: TableHeader<IOrder>[] = [
    {
      title: "",
      value: "isActive",
      width: "40px",
      sortable: true,
      render: (row: IOrder) => {
        return (
          <span>
            {row.isActive ? (
              <IconCustom
                icon={MyCheckIcon}
                className="text-success-200"
                size={30}
              />
            ) : (
              ""
            )}
          </span>
        );
      },
    },
    {
      title: "DATE",
      value: "createdAt",
      width: "180px",
      sortable: true,
      render: (row) => {
        const date = DateTime.fromISO(row.createdAt);

        return <span>{date.toFormat("MMM d, yyyy")}</span>;
      },
    },
    {
      title: "Shipper",
      value: "shipper",
      width: "180px",
      render: (row: IOrder) => {
        const shipper = row.dispatcher
          ? row.company?.name
          : row.trustedCarrie.companyName;
        return <span>{shipper}</span>;
      },
    },
    {
      title: "PHONE/EMAIL",
      value: "phone",
      width: "180px",
      render: (row: IOrder) => {
        const email = row.dispatcher?.email || row.trustedCarrie?.email;
        const phone = row.dispatcher?.phone || row.trustedCarrie?.phone;
        return <InfoBoxCell title={email} value={formatPhone(phone)} />;
      },
    },
    {
      title: "COST",
      value: "cost",
      width: "180px",
      sortable: true,
      render: (row: IOrder) => {
        return <span>${row.cost}</span>;
      },
    },
    {
      title: "COMMENT",
      value: "comment",
      width: "250px",
    },
  ];

  const fetchLoad = async () => {
    if (!id) return;
    try {
      const res = await loadsService.getOne(id);

      if (!res) return;

      setLoad(res);
    } catch (error) {
      toast.error(error as string, {
        autoClose: 3000,
      });
    }
  };

  const fetchOrders = async ({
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

    if (!id)
      return new Promise<IFindAll<IOrder>>((resolve) =>
        resolve({ rows: [], count: 0 }),
      );

    return orderService.findAndCountAll(id, {
      ...serverOptions,
      filters,
    });
  };

  useEffect(() => {
    fetchLoad().then();
  }, [id]);

  const clickBack = () => {
    navigate(ROUTES.DASHBOARD);
  };

  return (
    <>
      {load && (
        <div className="flex flex-col lg:flex-row">
          <div className="border rounded-[10px] bg-white p-[32px] w-full lg:w-[65%] lg:mr-6 mb-6 lg:mb-0">
            <div className="flex items-center justify-between mb-[25px]">
              <span>
                <BaseButton
                  size="xs"
                  variant="grey"
                  className="mr-[20px]"
                  onClick={clickBack}
                  round="rounded"
                >
                  <IconCustom icon={LeftArrowIcon} size={20} />
                </BaseButton>
              </span>
              <span className="font-medium text-lg">ID#{load.loadId}</span>
            </div>
            <div>
              <TablePage<IOrder>
                headers={headers}
                filtersConfig={filtersConfig}
                fetchData={fetchOrders}
                refresh={refresh}
                isSearch={false}
              />
            </div>
          </div>
          <div className="border rounded-[10px] bg-white p-[32px] w-full lg:w-[35%]">
            {load && <TabLoadDetails load={load} showPhotos={false} />}
          </div>
        </div>
      )}
    </>
  );
};

export default LoadOrderPage;
