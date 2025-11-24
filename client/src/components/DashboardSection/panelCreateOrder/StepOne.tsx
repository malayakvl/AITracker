import React, { useEffect, useState } from "react";
import IconCustom from "@components/ui/IconCustom.tsx";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import { ArrowLeftIcon } from "@components/icons/arrowLeft.tsx";
import LoadInfo from "@components/DashboardSection/panelCreateOrder/loadInfo.tsx";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import type { IUser } from "@/services/user.service.interfaces.ts";
import { toast } from "react-toastify";
import userService from "@/services/user.service.ts";

interface StepOneProps {
  load: ILoads;
  broker: IUser;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

export const StepOneComponent = ({
  load,
  broker,
  setIsActive,
  setStep,
}: StepOneProps): React.JSX.Element => {
  const [existDrivers, setExistDrivers] = useState<boolean>(false);

  const fetchDrivers = async () => {
    try {
      if (!load) return;

      const res = await userService.getDriversAvailable({
        truckType: load.truckType,
      });
      setExistDrivers(!!res?.length);
    } catch (error) {
      toast.error(error as string, { autoClose: 3000 });
    }
  };

  useEffect(() => {
    fetchDrivers().then();
  }, [load]);

  return (
    <>
      <LoadInfo load={load} broker={broker} />
      <div className="grid grid-cols- md:grid-cols-2 gap-4 mt-[30px]">
        <BaseButton
          variant="primary-outline"
          type="button"
          onClick={() => setIsActive(false)}
        >
          <IconCustom icon={ArrowLeftIcon} size={20} /> Back
        </BaseButton>
        {existDrivers && (
          <BaseButton
            variant="primary"
            type="button"
            onClick={() => setStep(2)}
          >
            Book this load
          </BaseButton>
        )}
      </div>
    </>
  );
};
