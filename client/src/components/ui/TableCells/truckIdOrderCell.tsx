import type { IOrder } from "@/services/order.service.interfaces.ts";

interface TruckIdOrderProps {
  title: string | number;
  truckId: string;
  orders?: IOrder[];
  className?: string;
}

const TruckIdOrderCell = ({
  title,
  truckId,
  orders,
  className,
}: TruckIdOrderProps) => {
  return (
    <div
      className={`flex align-middle leading-[22px] text-nowrap ${className || ""}`}
    >
      <span className="text-sm leading-[22px] mr-2">{title}:</span>
      {truckId && (
        <span className={`text-caption leading-[22px] text-gray-500  mr-2`}>
          {truckId}
        </span>
      )}
      {orders?.length ? <span>$</span> : null}
    </div>
  );
};

export default TruckIdOrderCell;
