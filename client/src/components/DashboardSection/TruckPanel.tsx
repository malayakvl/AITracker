import { useEffect, useState } from "react";
import type { IUser } from "@/services/user.service.interfaces.ts";
import { toast } from "react-toastify";
import TruckCard, {
  type TruckActionStateType,
} from "@components/ui/TruckCard.tsx";

export interface TruckActionStats {
  id: number;
  stateAction: TruckActionStateType;
}

interface TruckPanelProps {
  handleDriver: (driver: IUser) => void;
  fetch: () => Promise<IUser[] | undefined>;
  refresh: boolean;
  className?: string;
  stateActions?: TruckActionStats[];
}

export const TruckPanel = ({
  handleDriver,
  refresh,
  fetch,
  className = "",
  stateActions = [],
}: TruckPanelProps) => {
  const [drivers, setDrivers] = useState<IUser[]>();

  const fetchDrivers = async () => {
    try {
      const res = await fetch();
      setDrivers(res);
    } catch (error) {
      toast.error(error as string, { autoClose: 3000 });
    }
  };

  useEffect(() => {
    fetchDrivers().then();
  }, [refresh]);

  return (
    <div className={`grid grid-cols-1 gap-[15px] ${className}`}>
      {drivers &&
        drivers?.map((user) => {
          const hasAction = stateActions?.find(
            (action) => action?.id === user.id,
          );
          const stateAction = stateActions?.length
            ? hasAction
              ? hasAction?.stateAction
              : "disabled"
            : undefined;
          return (
            <TruckCard
              key={`truck_card_${user.id}`}
              user={user}
              stateAction={stateAction}
              renderAction={(e) => {
                e.stopPropagation();
                handleDriver(user);
              }}
            />
          );
        })}
    </div>
  );
};
