import InfoBoxCell from "@components/ui/TableCells/InfoBoxCell.tsx";
import { DotArrow } from "@components/icons/DotArrow.tsx";
import { Dot } from "@components/icons/Dot.tsx";

interface DestinationCellProps {
  data: {
    pickUpPolitical: string;
    pickUpCity: string;
    deliveryPolitical: string;
    deliveryCity: string;
    mileage: number;
    rate: number;
  };
}

const DestinationCell = ({ data }: DestinationCellProps) => {
  return (
    <div className="flex">
      <InfoBoxCell
        title={data.pickUpPolitical}
        value={data.pickUpCity}
        className=""
      />
      <div className="flex ml-[5px] mr-[5px] mt-[5px]">
        <Dot className="text-info-200 mt-[9px] mr-[6px]" />
        <span className="text-caption text-info-200">
          ${(data.rate / data.mileage).toFixed(2)}/mi
        </span>
        <DotArrow className="text-info-200 mt-[7px] ml-[6px]" />
      </div>
      <InfoBoxCell
        title={data.deliveryPolitical}
        value={data.deliveryCity}
        className=""
      />
    </div>
  );
};

export default DestinationCell;
