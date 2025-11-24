import type { IUser } from "@/services/user.service.interfaces.ts";
import React from "react";
import { Avatar } from "@components/ui/Avatar.tsx";
import { Badge } from "@components/ui/Badge.tsx";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { PlusInCircleIcon } from "@components/icons/PlusInCircle.tsx";
import { ExclamationMarkIcon } from "@components/icons/ExclamationMarkIcon.tsx";
import { MarkerIcon } from "@components/icons/Marker.tsx";
import { TruckIcon } from "@components/icons/truck.tsx";
import { MyCheckV2Icon } from "@components/icons/CheckV2.tsx";

export type TruckActionStateType = "disabled" | "active";

interface TruckCardProps {
  user: IUser;
  stateAction?: TruckActionStateType;
  renderAction?: (event: React.MouseEvent, row: IUser) => void;
}

const TruckCard = ({
  user,
  renderAction,
  stateAction,
}: TruckCardProps): React.JSX.Element => {
  return (
    <div className="border rounded-[10px] bg-gray-100 p-[20px]">
      <div className="flex">
        <div className="mr-[15px]">
          <Avatar user={user} />
        </div>
        <div className="align-middle flex-1">
          <p className="text-h5 text-black-500 mb-[5px]">
            {/*TODO Check if need space after lastname*/}
            {user.firstName} {user.lastName}{" "}
            <IconCustom icon={ExclamationMarkIcon} size={18} />
          </p>
          {user.truck?.truckType && (
            <Badge variant="default">{user.truck.truckType}</Badge>
          )}
        </div>
        {renderAction && (
          <div className="ml-[15px]">
            {stateAction === "active" ? (
              <span className="bg-primary-500 fill-white border-primary-500 stroke-white text-white px-[8px] py-[6px] rounded-full">
                <IconCustom icon={MyCheckV2Icon} size={20} />
              </span>
            ) : (
              <BaseButton
                round="rounded"
                size="xs"
                variant="primary-transparent"
                onClick={(event) => renderAction(event, user)}
                disabled={stateAction === "disabled"}
              >
                <IconCustom icon={PlusInCircleIcon} size={20} />
              </BaseButton>
            )}
          </div>
        )}
      </div>
      <div className="mt-[20px] pt-[20px] border-t-[1px] border-gray-800 flex justify-between">
        <div>
          <IconCustom icon={MarkerIcon} size={20} className="mr-[5px]" />
          <span className="text-gray-600">location</span>
        </div>
        <div>
          <IconCustom icon={TruckIcon} size={20} className="mr-[5px]" />
          <span className="text-gray-600">
            {user.truck?.model} {user.truck?.yearOfIssue}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TruckCard;
