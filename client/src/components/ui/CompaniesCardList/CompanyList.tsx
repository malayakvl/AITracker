import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import CompanyCard from "@components/ui/CompaniesCardList/CompanyCard.tsx";
import orderService from "@/services/order.service.ts";
import type { IOrder } from "@/services/order.service.interfaces.ts";
import { PanelWithCompanyInfo } from "@components/DashboardSection/PanelWithCompanyInfo.tsx";

interface ICompanyListProps {
  loadId: number;
}

export const CompanyList = ({ loadId }: ICompanyListProps) => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [activeOrder, setActiveOrder] = useState<IOrder | null>(null);
  const [isActive, setIsActive] = useState<boolean>(false);

  const fetchOrders = async () => {
    try {
      const res = await orderService.getAllByLoadId(loadId);
      setOrders(res);
    } catch (error) {
      toast.error(error as string, { autoClose: 3000 });
    }
  };

  useEffect(() => {
    fetchOrders().then();
  }, [loadId]);

  return (
    <div>
      <h6 className="font-medium mb-4">Available offers</h6>
      {!orders.length && <span>Orders are empty 😢</span>}
      <div className="grid grid-cols-1 gap-[15px]">
        {orders.map((order) => (
          <CompanyCard
            key={order.id}
            order={order}
            openPanelHandler={() => {
              setActiveOrder(order);
              setIsActive(true);
            }}
          />
        ))}
        <PanelWithCompanyInfo
          isActive={isActive}
          order={activeOrder}
          onClose={() => {
            setIsActive(false);
            setActiveOrder(null);
          }}
        />
      </div>
    </div>
  );
};
