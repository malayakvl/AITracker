import IconCustom from "@components/ui/IconCustom.tsx";
import { SetIcon } from "@components/icons/set.tsx";
import React, { useMemo } from "react";

interface WidgetBigProps {
  rate: string | number;
  mileage: string | number;
  commodity: string;
  pickUpPolitical?: string;
  pickUpCity?: string;
  deliveryPolitical?: string;
  deliveryCity?: string;
}

const WidgetBig: React.FC<WidgetBigProps> = ({
  rate,
  mileage,
  commodity,
  pickUpPolitical,
  pickUpCity,
  deliveryPolitical,
  deliveryCity,
}) => {
  const perMile = useMemo(() => {
    if (+rate == 0 || +mileage == 0) return 0;
    return rate && mileage ? (+rate / +mileage).toFixed(2) : 0;
  }, [rate, mileage]);

  return (
    <div className="rounded-[10px] border p-[16px]">
      <div className="flex items-center justify-between mb-[10px]">
        <span className="text-h4 text-primary-500">
          ${rate} / {mileage} mi
        </span>
        <span className="text-caption text-warning-200">${perMile}/mi</span>
      </div>
      {pickUpPolitical && deliveryPolitical && (
        <div className="flex items-start justify-between mb-[10px] text-sm">
          <span className="flex flex-col">
            <span className="text-black-500 font-medium">
              {pickUpPolitical}
            </span>
            <span className="text-gray-600">{pickUpCity}</span>
          </span>
          <span className="border-dashed border-b-[1px] border-primary-600 flex-1 mx-[10px] mt-[15px]" />
          <span className="flex flex-col">
            <span className="text-black-500 font-medium">
              {deliveryPolitical}
            </span>
            <span className="text-gray-600">{deliveryCity}</span>
          </span>
        </div>
      )}
      <div className="border-t-[1px] border-gray-800 flex items-center justify-between pt-[10px] text-black-500">
        <span className="flex items-center">
          <IconCustom icon={SetIcon} size={20} className="mr-[10px]" />{" "}
          Commodity:
        </span>
        <span>{commodity}</span>
      </div>
    </div>
  );
};

export default WidgetBig;
