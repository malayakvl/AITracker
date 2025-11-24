import React, { useCallback, useState } from "react";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import { toast } from "react-toastify";
import type { IOrder } from "@/services/order.service.interfaces.ts";
import CompanyCard from "@components/ui/CompaniesCardList/CompanyCard.tsx";
import SlidingPanel from "@components/ui/SlidingPanel.tsx";
import ConfirmModal from "@components/modals/ConfirmModal.tsx";
import orderService from "@/services/order.service.ts";
import IconCustom from "@components/ui/IconCustom.tsx";
import { MyLogoIcon } from "@components/icons/logo.tsx";

interface PanelWithCompanyInfoProps {
  order: IOrder | null;
  isActive: boolean;
  onClose: () => void;
}

export const PanelWithCompanyInfo: React.FC<PanelWithCompanyInfoProps> = ({
  isActive,
  order,
  onClose,
}) => {
  const [isActiveModal, setIsActiveModal] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);

  const message = useCallback(() => {
    const commonText = "Are you sure you want to give load";

    if (!order) return;

    if (order?.company)
      return `${commonText} ${order.load.loadId} to ${order.company.name} for $${order.cost}`;

    if (order?.trustedCarrie)
      return `${commonText} ${order.load.loadId} to ${order.trustedCarrie.firstName} ${order.trustedCarrie.lastName} for $${order.cost}`;
  }, [order]);

  const textCongratulation = useCallback(() => {
    if (!order) return;

    const commonText = `Congratulations, your load ${order.load.loadId} has been given to `;

    if (order?.company)
      return `${commonText} ${order.company.name} for ${order.cost}`;

    if (order?.trustedCarrie)
      return `${commonText} ${order.trustedCarrie.firstName} ${order.trustedCarrie.firstName} for ${order.cost}`;
  }, [order]);

  const onCloseHandler = () => {
    setStep(1);
    onClose();
  };

  const handleCloseArchive = async () => {
    await orderService.setArchivedOrder(order!.id);
    toast.success("Your offer archived");
    onClose();
  };

  const onConfirmHandler = () => {
    setStep(2);
  };

  const approveOrderHandler = async () => {
    await orderService.approveOrder(order!.id);
    toast.success("Offer was approved");
    setStep(3);
  };

  return (
    <>
      <SlidingPanel
        setIsActive={onCloseHandler}
        active={isActive}
        position="right"
        size="lg"
      >
        {order && (
          <>
            <div className="flex flex-col p-[20px] sm:p-[16px] md:p-[20px]">
              {step !== 3 && (
                <>
                  <h3 className="mb-[16px]">Offer details {order.id}</h3>
                  <CompanyCard order={order} />
                </>
              )}

              {step === 1 && (
                <div className="grid grid-cols-3 gap-4 mt-[30px]">
                  <BaseButton
                    onClick={handleCloseArchive}
                    size="sm"
                    variant="danger"
                  >
                    Archive offer
                  </BaseButton>
                  <BaseButton
                    size="sm"
                    variant="primary-outline"
                    onClick={onClose}
                  >
                    Cancel
                  </BaseButton>
                  <BaseButton
                    onClick={() => setIsActiveModal(true)}
                    size="sm"
                    variant="primary-outline"
                  >
                    Accept offer
                  </BaseButton>
                </div>
              )}
            </div>
            {step === 2 && (
              <>
                <div className="flex mt-[10px] gap-4 w-full max-w-[350px]">
                  <BaseButton
                    variant="primary-outline"
                    fullWidth
                    onClick={() => setStep(1)}
                  >
                    Back
                  </BaseButton>
                  <BaseButton
                    variant="primary"
                    fullWidth
                    onClick={approveOrderHandler}
                  >
                    Next
                  </BaseButton>
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <div className="flex flex-col min-h-full justify-center items-center text-center">
                  <div className="mb-[16px]">
                    <IconCustom icon={MyLogoIcon} size={46} />
                  </div>
                  <h4 className="mb-[20px]">{textCongratulation()}</h4>
                  <div className="flex gap-4 w-full max-w-[350px]">
                    <BaseButton
                      fullWidth
                      onClick={() => {
                        onClose();
                        window.location.reload();
                      }}
                      variant="primary-outline"
                    >
                      Check status
                    </BaseButton>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </SlidingPanel>
      {order && (
        <ConfirmModal
          text={message()}
          setIsActive={setIsActiveModal}
          isActive={isActiveModal}
          onConfirm={onConfirmHandler}
        />
      )}
    </>
  );
};
