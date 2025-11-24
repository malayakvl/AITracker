import { Info } from "lucide-react";
import { useState } from "react";

interface InfoTooltipProps {
  price?: string | number;
  comment?: string;
}

const InfoTooltip: React.FC<InfoTooltipProps> = ({ price, comment }) => {
  const [show, setShow] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <button className="p-1 rounded hover:bg-gray-100">
        <Info size={18} className="text-gray-500" />
      </button>

      {show && (
        <div
          className="absolute bottom-full left-1/2 -translate-x-1/2
               w-max max-w-xs rounded bg-white text-base text-primary-500
               px-3 py-2 shadow-lg z-50"
        >
          <div>Price: {price ?? "—"}</div>
          <div>{comment ?? "No comment"}</div>
        </div>
      )}
    </div>
  );
};

export default InfoTooltip;
