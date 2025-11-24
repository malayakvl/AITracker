import React, { useEffect, useState } from "react";
import SlidingPanel from "@components/ui/SlidingPanel.tsx";
import {
  TrustedCarrierForm,
  type TrustedCarrierFormData,
} from "@components/forms/TrustedCarrierForm.tsx";
import type { ITrustedCarrier } from "@/services/trustedCarrier.service.interfaces.ts";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import trustedCarrierService from "@/services/trustedCarrier.service.ts";

interface PanelWithTrustedCarrierFormProps {
  className?: string;
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  setItemId?: React.Dispatch<React.SetStateAction<number | null>>;
  itemId?: number | null;
}

export const PanelWithTrustedCarrierForm = ({
  className = "",
  setRefresh,
  isActive,
  setIsActive,
  itemId,
  setItemId,
}: PanelWithTrustedCarrierFormProps): React.JSX.Element => {
  const [item, setItem] = useState<ITrustedCarrier | null>(null);

  const fetchItem = async () => {
    if (itemId) {
      const data = await trustedCarrierService.getOne(itemId);
      setItem(data);
    }
  };

  useEffect(() => {
    fetchItem();
  }, [itemId]);

  const onSubmit = async (data: TrustedCarrierFormData) => {
    try {
      if (itemId) {
        await trustedCarrierService.update(itemId, data);
      } else {
        await trustedCarrierService.create(data);
      }
      setRefresh((refresh) => !refresh);
      setIsActive(false);
      if (setItemId) {
        setItemId(null);
        setItem(null);
      }
      toast.success(
        `Trusted Carrier ${itemId ? "updated" : "added"} successfully.`,
      );
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  useEffect(() => {
    if (!isActive) {
      if (setItemId) {
        setItemId(null);
        setItem(null);
      }
    }
  }, [isActive]);

  const onCancel = () => {
    setIsActive(false);
    if (setItemId) {
      setItemId(null);
      setItem(null);
    }
  };

  return (
    <div className={className}>
      <SlidingPanel
        setIsActive={setIsActive}
        active={isActive}
        position="right"
        size="lg"
      >
        <TrustedCarrierForm
          onSubmit={onSubmit}
          onCancel={onCancel}
          item={item}
        />
      </SlidingPanel>
    </div>
  );
};
