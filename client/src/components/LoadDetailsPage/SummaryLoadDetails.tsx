import React from "react";
import { DateTime } from "luxon";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import WidgetBig from "@components/ui/WidgetBig.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { UserIcon } from "@components/icons/User.tsx";
import { PhoneIcon } from "@components/icons/PhoneIcon.tsx";
import { CostIcon } from "@components/icons/Cost.tsx";
import { DistanceIcon } from "@components/icons/Distance.tsx";
import { FlagIcon } from "@components/icons/Flag.tsx";
import { CalendarIcon } from "@components/icons/Calendar.tsx";
import { MarkerIcon } from "@components/icons/Marker.tsx";
import { WeightIcon } from "@components/icons/Weight.tsx";
import { NoteIcon } from "@components/icons/Note.tsx";
import { formatPhone } from "@lib/formatPhone.lib.ts";

interface SummaryLoadDetailsProps {
  load: ILoads;
}

interface ILoadDetails {
  label: string;
  value: string | number;
  icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  styles?: string;
}

export const SummaryLoadDetails: React.FC<SummaryLoadDetailsProps> = ({
  load,
}) => {
  const loadDetails: Array<ILoadDetails> = [
    {
      label: "Customer:",
      value: `${load.customerFirstName} ${load.customerLastName}`,
      icon: UserIcon,
    },
    {
      label: "Customer phone:",
      value: formatPhone(load.customerPhone),
      icon: PhoneIcon,
    },
    {
      label: "Rate:",
      value: `$${load.rate}`,
      icon: CostIcon,
    },
    {
      label: "Mileage:",
      value: `${load.mileage}/mi`,
      icon: DistanceIcon,
    },
    {
      label: "Pickup:",
      value: load.pickUpLocation,
      icon: FlagIcon,
    },
    {
      label: "Delivery:",
      value: load.deliveryLocation,
      icon: MarkerIcon,
    },
    {
      label: "Pickup date:",
      value: DateTime.fromISO(load.pickUpDate).toFormat("MMM d, yyyy"),
      icon: CalendarIcon,
    },
    {
      label: "Delivery date:",
      value: DateTime.fromISO(load.deliveryDate).toFormat("MMM d, yyyy"),
      icon: CalendarIcon,
    },
    {
      label: "Pickup Appointment:",
      value: `${load.pickUpAppointment ? "Yes" : "No"}`,
      icon: WeightIcon,
    },
    {
      label: "Delivery Appointment:",
      value: `${load.deliveryAppointment ? "Yes" : "No"}`,
      icon: WeightIcon,
    },
    {
      label: "Pickup Notes:",
      value: `${load.pickUpNote}`,
      icon: NoteIcon,
    },
    {
      label: "Delivery Notes:",
      value: `${load.deliveryNote}`,
      icon: NoteIcon,
    },
    {
      label: "Height:",
      value: `${load.height}`,
      icon: WeightIcon,
    },
    {
      label: "Weight:",
      value: `${load.weight} lbs`,
      icon: WeightIcon,
    },
    {
      label: "Length:",
      value: `${load.length}`,
      icon: WeightIcon,
    },
    {
      label: "Stops:",
      value: `${load.stops.map((item) => item.address).join("; ")}`,
      icon: DistanceIcon,
    },
    {
      label: "Notes:",
      value: `${load.notes}`,
      icon: NoteIcon,
      styles: "col-span-2",
    },
  ];

  return (
    <>
      <div className="mb-[25px]">
        <WidgetBig
          rate={load.rate}
          mileage={load.mileage}
          commodity={load.commodity}
          pickUpPolitical={load.pickUpPolitical}
          pickUpCity={load.pickUpCity}
          deliveryPolitical={load.deliveryPolitical}
          deliveryCity={load.deliveryCity}
        />
      </div>
      <div>
        <ul className="list-underline grid grid-cols-1 md:grid-cols-2 gap-x-[25px]">
          {loadDetails.map(({ label, value, icon, styles }, idx) => (
            <li
              key={idx}
              className={`flex justify-between items-start flex-wrap ${styles || ""}`}
            >
              <span className="flex items-center text-nowrap mr-[25px] pb-[15px]">
                <IconCustom icon={icon} size={20} className="mr-[10px]" />
                {label}
              </span>
              <span className="h-full pb-[15px]">{value}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
