import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import loadsService from "@/services/loads.service.ts";
import orderService from "@/services/order.service.ts";
import SlidingPanel from "@components/ui/SlidingPanel.tsx";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import type { IUser } from "@/services/user.service.interfaces.ts";
import { type TruckActionStats } from "@components/DashboardSection/TruckPanel.tsx";
import ModalPanel from "@components/ui/ModalPanel.tsx";
import type {
  IOrder,
  IOrderCreate,
} from "@/services/order.service.interfaces.ts";
import { OrderForm, type OrderFormData } from "@components/forms/OrderForm.tsx";
import { useAppSelector } from "@/store/hooks.ts";
import type { TruckActionStateType } from "@components/ui/TruckCard.tsx";
import { StepOneComponent } from "@components/DashboardSection/panelCreateOrder/StepOne.tsx";
import { StepTwoComponent } from "@components/DashboardSection/panelCreateOrder/StepTwo.tsx";

interface PanelWithLoadFormProps {
  id: number | null;
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  className: string;
  refresh: boolean;
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
}

export const PanelCreateOrder = ({
  id,
  isActive,
  setIsActive,
  className,
  refresh,
  setRefresh,
}: PanelWithLoadFormProps): React.JSX.Element => {
  const user = useAppSelector((state) => state.user.user);
  const [step, setStep] = useState<number>(1);
  const [activeModal, setActiveModal] = useState<boolean>(false);
  const [item, setItem] = useState<ILoads>();
  const [driver, setDriver] = useState<IUser>();
  const [orders, setOrders] = useState<IOrder[]>();
  const [stateActions, setStateActions] = useState<TruckActionStats[]>();
  const [formData, setFormData] = useState<IOrderCreate>();

  const fetchLoad = async (id: number): Promise<ILoads> => {
    const res = await loadsService.getOneForLoadBoard(id);
    setItem(res);
    return res;
  };

  const fetchDispatcherOrdersOnLoad = async (id: number): Promise<IOrder[]> => {
    const res = await orderService.getAllByLoadId(id);
    setOrders(res);
    return res;
  };

  const fetchData = async (id: number) => {
    try {
      await fetchLoad(id);
      await fetchDispatcherOrdersOnLoad(id);
    } catch (err) {
      toast.error(getErrorMessage(err), { autoClose: 3000 });
    }
  };

  useEffect(() => {
    if (id) fetchData(id).then();
  }, [id]);

  useEffect(() => {
    setStep(1);
  }, [isActive]);

  useEffect(() => {
    if (!orders?.length) {
      setStateActions([]);
      return;
    }
    const res = orders.map((order) => ({
      id: order.driverId,
      stateAction: "active" as TruckActionStateType,
    }));
    setStateActions(res);
  }, [orders]);

  const closeModal = () => {
    setActiveModal(false);
  };

  const handleForm = async (data: OrderFormData) => {
    if (!driver || !item || !item.broker || !user || !id) return;
    const finalData = {
      ...data,
      loadId: id,
      dispatcherId: user.id,
      brokerId: item.broker.id,
      driverId: driver.id,
    };
    setFormData(finalData);
    setStateActions([
      { id: driver.id, stateAction: "active" as TruckActionStateType },
    ]);
    closeModal();
  };

  return (
    <div className={className}>
      <ModalPanel
        active={activeModal}
        setIsActive={setActiveModal}
        manipulateOverlay={false}
      >
        <OrderForm onCancel={closeModal} onSubmit={handleForm} />
      </ModalPanel>
      <SlidingPanel
        setIsActive={setIsActive}
        active={isActive}
        position="right"
        size="lg"
      >
        {item && item.broker && (
          <>
            {step === 1 && (
              <StepOneComponent
                load={item}
                broker={item.broker}
                setStep={setStep}
                setIsActive={setIsActive}
              />
            )}
            {step === 2 && (
              <StepTwoComponent
                setActiveModal={setActiveModal}
                setStep={setStep}
                setIsActive={setIsActive}
                broker={item.broker}
                load={item}
                refresh={refresh}
                setRefresh={setRefresh}
                setDriver={setDriver}
                stateActions={stateActions}
                formData={formData}
              />
            )}
          </>
        )}
      </SlidingPanel>
    </div>
  );
};
