import React from "react";
import { DateTime } from "luxon";
import { DotArrowBig } from "@components/icons/DotArrowBig.tsx";
import InfoBoxCell from "@components/ui/TableCells/InfoBoxCell.tsx";

interface DateRangeCellProps {
  from: string;
  to: string;
}

export const DateRangeCell: React.FC<DateRangeCellProps> = ({ from, to }) => {
  const fromDate = DateTime.fromISO(from);
  const toDate = DateTime.fromISO(to);

  return (
    <div className="flex">
      <InfoBoxCell
        title={fromDate.toFormat("MMM d, yyyy")}
        value={fromDate.toFormat("h:mma")}
        className="mr-[6px]"
      />
      <div className="mt-[9px]">
        <DotArrowBig className="text-info-200" />
      </div>
      <InfoBoxCell
        title={toDate.toFormat("MMM d, yyyy")}
        value={toDate.toFormat("h:mma")}
        className="ml-[6px]"
      />
    </div>
  );
};
