import React, { useEffect, useState } from "react";
import SlidingPanel from "@components/ui/SlidingPanel.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import truckService from "@/services/truck.service.ts";
import { TruckForm, type TruckFormData } from "@components/forms/TrackForm.tsx";
import type { ITruck } from "@/services/truck.service.interfaces.ts";

interface TrackFormProps {
  className?: string;
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  setItemId?: React.Dispatch<React.SetStateAction<number | null>>;
  itemId?: number | null;
}

export const PanelWithTrackForm = ({
  className = "",
  setRefresh,
  isActive,
  setIsActive,
  itemId,
  setItemId,
}: TrackFormProps): React.JSX.Element => {
  const [item, setItem] = useState<ITruck | null>(null);

  const fetchItem = async () => {
    if (itemId) {
      const data = await truckService.getOne(itemId);
      setItem(data);
    }
  };

  useEffect(() => {
    fetchItem();
  }, [itemId]);

  const onSubmit = async (data: TruckFormData) => {
    try {
      if (itemId) {
        await truckService.update(itemId, data);
      } else {
        await truckService.create(data);
      }
      setRefresh((refresh) => !refresh);
      setIsActive(false);
      if (setItemId) {
        setItemId(null);
        setItem(null);
      }
      toast.success(`Truck ${itemId ? "updated" : "added"} successfully.`);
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
        <TruckForm onSubmit={onSubmit} onCancel={onCancel} item={item} />
      </SlidingPanel>
    </div>
  );
};
