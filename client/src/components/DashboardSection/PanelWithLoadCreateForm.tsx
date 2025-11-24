import React, { useEffect, useState } from "react";
import loadsService from "@/services/loads.service.ts";
import SlidingPanel from "@components/ui/SlidingPanel.tsx";
import { type LoadFormData, LoadForm } from "@components/forms/LoadForm.tsx";
import { useAppSelector } from "@/store/hooks.ts";
import { toast } from "react-toastify";
import { ROLES } from "@/consts/roles.const.ts";

interface LoadDefaultParameters {
  driverId?: number | null;
  truckType?: string | "";
}

interface PanelWithLoadFormProps {
  className?: string;
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  defaultParameters?: LoadDefaultParameters;
}

interface LoadCreate {
  deliveryDate: string;
  pickUpDate: string;
  pickUpLocation: string;
  deliveryLocation: string;
  brokerId: number | null;
  dispatcherId: number | null;
}

export const PanelWithLoadCreateForm = ({
  className = "",
  setRefresh,
  isActive,
  setIsActive,
  defaultParameters,
}: PanelWithLoadFormProps): React.JSX.Element => {
  const user = useAppSelector((state) => state.user.user);
  const [item, setItem] = useState<LoadCreate>({
    deliveryDate: "",
    pickUpDate: "",
    brokerId: null,
    dispatcherId: null,
    pickUpLocation: "",
    deliveryLocation: "",
  });

  useEffect(() => {
    if (user) {
      if (user.roles.includes(ROLES.BROKER))
        setItem((prev) => ({ ...prev, brokerId: user.id }));
      if (
        [ROLES.DISPATCHER, ROLES.ADMIN].some((role) =>
          user.roles.includes(role),
        )
      ) {
        setItem((prev) => ({ ...prev, dispatcherId: user.id }));
      }
    }
  }, [user]);

  useEffect(() => {
    if (defaultParameters) {
      setItem((prev) => ({ ...prev, ...defaultParameters }));
    }
  }, [defaultParameters]);

  const onSubmit = async (data: LoadFormData) => {
    const finalData = {
      ...defaultParameters,
      ...data,
      ...(item.brokerId && { brokerId: item.brokerId }),
      ...(item.dispatcherId && { dispatcherId: item.dispatcherId }),
    };
    delete finalData.loadType;
    Object.entries(finalData).forEach(([key, value]) => {
      if (value === null) delete finalData[key as keyof typeof finalData];
    });
    const load = await loadsService.create(finalData);
    setRefresh((prev) => !prev);
    setIsActive(false);
    toast.success(`ID#${load.loadId} was created` as string, {
      autoClose: 3000,
    });
  };
  const onCancel = () => {
    setIsActive(false);
  };

  return (
    <div className={className}>
      <SlidingPanel
        setIsActive={setIsActive}
        active={isActive}
        position="right"
        size="lg"
      >
        <LoadForm onSubmit={onSubmit} onCancel={onCancel} item={item} />
      </SlidingPanel>
    </div>
  );
};
