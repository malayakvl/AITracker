import InfoBoxCell from "@components/ui/TableCells/InfoBoxCell.tsx";
import { DotArrow } from "@components/icons/DotArrow.tsx";

interface DestinationCellV2Props {
  data: {
    pickUpPolitical: string;
    pickUpCity: string;
    deliveryPolitical: string;
    deliveryCity: string;
    mileage: number;
  };
}

const DestinationCellV2 = ({ data }: DestinationCellV2Props) => {
  return (
    <div className="flex">
      <InfoBoxCell
        title={data.pickUpCity}
        value={data.pickUpPolitical}
        className=""
      />
      <div className="flex ml-[5px] mr-[5px] mt-[5px]">
        <DotArrow className="text-info-200 mt-[7px] ml-[6px]" />
      </div>
      <InfoBoxCell
        title={data.deliveryCity}
        value={data.deliveryPolitical}
        className=""
      />
    </div>
  );
};

export default DestinationCellV2;
