import type { ILoads } from "@/services/loads.service.interfaces.ts";
import { LOAD_STATUSES, type LoadStatusType } from "@/consts/statuses.const.ts";
import { HandShake } from "@components/icons/HandShake.tsx";
import { ArrivePickupDone } from "@components/icons/ArrivePickupDone.tsx";
import { PickedUp } from "@components/icons/PickedUp.tsx";
import { CompletedHistrory } from "@components/icons/CompletedHistrory.tsx";
import { LOAD_STATUS_LOGS_LABELS_BY_VALUE } from "@/consts/statusesLogs.const.ts";
import { formatedDateTime } from "@lib/formatedDateTime.ts";

interface LoadStatusLogsProps {
  load: ILoads;
}

const LoadStatusLogs = ({ load }: LoadStatusLogsProps) => {
  const LOAD_STATUS_LOGS_ICONS_BY_VALUE: Record<LoadStatusType, any> = {
    [LOAD_STATUSES.AVAILABLE]: <HandShake />,
    [LOAD_STATUSES.ACCEPTED]: <ArrivePickupDone />,
    [LOAD_STATUSES.OPEN]: <PickedUp />,
    [LOAD_STATUSES.COVERED]: <ArrivePickupDone />,
    [LOAD_STATUSES.DISPATCHED]: <CompletedHistrory />,
    [LOAD_STATUSES.AT_PICKUP]: <CompletedHistrory />,
    [LOAD_STATUSES.IN_TRANSIT]: <HandShake />,
    [LOAD_STATUSES.LOADED]: <ArrivePickupDone />,
    [LOAD_STATUSES.AT_CONSIGNED]: <HandShake />,
    [LOAD_STATUSES.DELIVERED]: <ArrivePickupDone />,
    [LOAD_STATUSES.TONU]: <CompletedHistrory />,
  } as const;

  return (
    <div>
      {load.statusLogs.map((item, index) => (
        <div key={index} className="relative flex mb-5">
          {index !== load.statusLogs.length - 1 && (
            <div className="absolute left-[16px] top-[32px] h-[calc(100%-13px)] border-l-2 border-dashed border-gray-50 z-0" />
          )}
          <div className="bg-primary-500 text-white flex justify-center items-center w-[34px] h-[34px] rounded-full mr-2">
            {LOAD_STATUS_LOGS_ICONS_BY_VALUE[item.status]}
          </div>
          <div>
            <h6 className="text-base font-medium mb-2">
              {LOAD_STATUS_LOGS_LABELS_BY_VALUE[item.status]}
            </h6>
            <span className="text-sm text-gray-200">
              {formatedDateTime(item.createdAt)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadStatusLogs;
