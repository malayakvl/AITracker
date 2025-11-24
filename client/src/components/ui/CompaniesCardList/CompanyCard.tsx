import React from "react";
import { Avatar } from "@components/ui/Avatar.tsx";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { PlusInCircleIcon } from "@components/icons/PlusInCircle.tsx";
import { Badge } from "@components/ui/Badge.tsx";
import { Star } from "lucide-react";
import { PhoneIcon } from "@components/icons/PhoneIcon.tsx";
import type { IOrder } from "@/services/order.service.interfaces";

interface TruckCardProps {
  order: IOrder;
  openPanelHandler?: () => void;
}

const CompanyCard = ({
  order,
  openPanelHandler,
}: TruckCardProps): React.JSX.Element => {
  return (
    <div className="text-h5 border rounded-[10px] bg-gray-100 p-[20px] sm:p-[16px] md:p-[20px]">
      {order?.company && (
        <div className="flex flex-col sm:flex-row mb-[20px] pb-[20px] border-b-[1px] border-gray-800">
          <div className="mr-0 sm:mr-[15px] mb-2 sm:mb-0 flex-shrink-0">
            <Avatar user={order.dispatcher} />
          </div>
          <div className="align-middle flex-1">
            <p className="text-h5 text-black-500 mb-[5px]">
              {order.company.name}
            </p>
            <div className="flex gap-1 flex-wrap">
              <Badge variant="default">{order.company.mcNumber}</Badge>
              <Badge variant="default">{order.driver.truck.truckType}</Badge>
              <Badge variant="default">{order.driver.truck.truckNumber}</Badge>
            </div>
          </div>
          {openPanelHandler && (
            <div>
              <BaseButton
                className="w-[36px] h-[36px] flex items-center justify-center"
                round="rounded"
                size="xs"
                variant="primary-transparent"
                onClick={openPanelHandler}
              >
                <IconCustom icon={PlusInCircleIcon} size={20} />
              </BaseButton>
            </div>
          )}
        </div>
      )}
      {order.dispatcher && (
        <div className="mb-[20px] pb-[20px] border-b-[1px] border-gray-800">
          <div className="flex flex-col sm:flex-row">
            <div className="mr-0 sm:mr-[15px] mb-2 sm:mb-0 flex-shrink-0">
              <Avatar user={order.dispatcher} />
            </div>
            <div className="align-middle flex-1">
              <p className="text-h5 text-black-500 mb-[5px]">
                {order.dispatcher.firstName} {order.dispatcher.lastName}
              </p>
              <div className="flex gap-1 flex-wrap">
                <Badge variant="default" className="capitalize">
                  dispatcher
                </Badge>
              </div>
            </div>
            <div>
              <a href={`tel:${order.dispatcher.phone}`}>
                <BaseButton
                  size="xs"
                  variant="primary"
                  round="rounded"
                  className="w-[36px] h-[36px] flex items-center justify-center"
                >
                  <IconCustom icon={PhoneIcon} size={20} />
                </BaseButton>
              </a>
            </div>
          </div>
        </div>
      )}
      {order.trustedCarrie && (
        <>
          {order.trustedCarrie.companyName &&
            order.trustedCarrie.companyName.length > 0 && (
              <div className="flex flex-col sm:flex-row mb-[20px] pb-[20px] border-b-[1px] border-gray-800">
                <div className="align-middle flex-1">
                  <p className="text-h5 text-black-500 mb-[5px]">
                    {order.trustedCarrie.companyName}
                  </p>
                </div>
              </div>
            )}
          <div className="mb-[20px] pb-[20px] border-b-[1px] border-gray-800">
            <div className="flex flex-col sm:flex-row">
              <div className="align-middle flex-1">
                <p className="text-h5 text-black-500 mb-[5px]">
                  {order.trustedCarrie.firstName} {order.trustedCarrie.lastName}
                </p>
                <div className="flex gap-1 flex-wrap">
                  <Badge variant="default" className="capitalize">
                    truster carrier
                  </Badge>
                </div>
              </div>
              <div>
                <a href={`tel:${order.trustedCarrie.phone}`}>
                  <BaseButton
                    size="xs"
                    variant="primary"
                    round="rounded"
                    className="w-[36px] h-[36px] flex items-center justify-center"
                  >
                    <IconCustom icon={PhoneIcon} size={20} />
                  </BaseButton>
                </a>
              </div>
              {openPanelHandler && (
                <div>
                  <BaseButton
                    className="w-[36px] h-[36px] flex items-center justify-center ml-[15px]"
                    round="rounded"
                    size="xs"
                    variant="primary-transparent"
                    onClick={openPanelHandler}
                  >
                    <IconCustom icon={PlusInCircleIcon} size={20} />
                  </BaseButton>
                </div>
              )}
            </div>
          </div>
        </>
      )}
      <p className="mb-[20px] pb-[20px] border-b-[1px] border-gray-800">
        {order.comment}
      </p>
      <div className="font-medium text-black-500 flex justify-between">
        <span>${order.cost}</span>
        <div className="flex justify-center items-center gap-x-1">
          <Star className="w-5 h-5" />
          <span>7</span>
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;
