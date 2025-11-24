import React from "react";
import IconCustom from "@components/ui/IconCustom.tsx";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import { ArrowLeftIcon } from "@components/icons/arrowLeft.tsx";
import { Avatar } from "@components/ui/Avatar.tsx";
import WidgetBig from "@components/ui/WidgetBig.tsx";
import {
  type TruckActionStats,
  TruckPanel,
} from "@components/DashboardSection/TruckPanel.tsx";
import type { IUser } from "@/services/user.service.interfaces.ts";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import userService from "@/services/user.service.ts";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import orderService from "@/services/order.service.ts";
import type { IOrderCreate } from "@/services/order.service.interfaces.ts";

interface StepTwoProps {
  broker: IUser;
  load: ILoads;
  refresh: boolean;
  setActiveModal: React.Dispatch<React.SetStateAction<boolean>>;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
  setDriver: React.Dispatch<React.SetStateAction<IUser | undefined>>;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  stateActions?: TruckActionStats[];
  formData: IOrderCreate | undefined;
}

export const StepTwoComponent = ({
  broker,
  load,
  refresh,
  setActiveModal,
  setIsActive,
  setRefresh,
  setDriver,
  setStep,
  stateActions,
  formData,
}: StepTwoProps): React.JSX.Element => {
  const handleDriver = async (user: IUser) => {
    setActiveModal(true);
    setDriver(user);
  };

  const getTrucks = async () => {
    try {
      return userService.getDriversAvailable({ truckType: load.truckType });
    } catch (err) {
      toast.error(getErrorMessage(err), { autoClose: 3000 });
    }
  };

  const onSubmit = async () => {
    if (!formData) return;
    try {
      await orderService.create(formData);
      setIsActive(false);
      setRefresh((prev) => !prev);
      toast.success(`Order was created` as string, {
        autoClose: 3000,
      });
    } catch (err) {
      toast.error(getErrorMessage(err), { autoClose: 3000 });
    }
  };

  return (
    <>
      <div className="flex justify-center mb-[30px]">
        <Avatar
          user={broker}
          fontSize="80px"
          lineHeight="140px"
          width="148px"
          height="148px"
          additionalClasses="mr-[20px]"
        />
      </div>
      <div className="mb-[25px]">
        <WidgetBig
          rate={load.rate}
          mileage={load.mileage}
          commodity={load.commodity}
          pickUpPolitical={load.pickUpPolitical}
          pickUpCity={load.pickUpCity}
          deliveryPolitical={load.deliveryPolitical}
          deliveryCity={load.deliveryCity}
        />
      </div>
      <div>
        <p className="text-h5 text-black-500 mb-[20px]">
          Choose available truck for this load:
        </p>
        <TruckPanel
          handleDriver={handleDriver}
          refresh={refresh}
          fetch={getTrucks}
          className="grid-cols-2"
          stateActions={stateActions}
        />
        <div className="grid grid-cols- md:grid-cols-2 gap-4 mt-[30px]">
          <BaseButton
            variant="primary-outline"
            type="button"
            onClick={() => setStep(1)}
          >
            <IconCustom icon={ArrowLeftIcon} size={20} /> Back
          </BaseButton>
          <BaseButton
            variant="primary"
            type="button"
            onClick={() => onSubmit()}
          >
            Book this load
          </BaseButton>
        </div>
      </div>
    </>
  );
};
