import React, { useEffect, useState } from "react";
import type { IUser } from "@/services/user.service.interfaces.ts";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import { type Coordinates, Map } from "@components/ui/Map.tsx";
import { SummaryLoadDetails } from "@components/LoadDetailsPage/SummaryLoadDetails.tsx";
import { Avatar } from "@components/ui/Avatar.tsx";

interface LoadFormProps {
  broker: IUser;
  load: ILoads;
}

const LoadInfo = ({ broker, load }: LoadFormProps): React.JSX.Element => {
  const [origin, setOrigin] = useState<Coordinates>();
  const [destination, setDestination] = useState<Coordinates>();
  const [waypoints, setWaypoints] =
    useState<Array<google.maps.DirectionsWaypoint>>();

  useEffect(() => {
    if (load) {
      setOrigin({ lat: +load.pickUpLat, lng: +load.pickUpLng });
      setDestination({ lat: +load.deliveryLat, lng: +load.deliveryLng });
      setWaypoints(
        load.stops.map((stop) => ({
          location: stop,
          stopover: true,
        })),
      );
    }
  }, [load]);

  return (
    <>
      <div className="mb-[25px] flex items-center">
        <Avatar
          user={broker}
          fontSize="30px"
          lineHeight="40px"
          width="64px"
          height="64px"
          additionalClasses="mr-[20px]"
        />
        <div className="text-h2 font-normal">{broker?.company?.name}</div>
      </div>
      {origin && destination && waypoints && (
        <div className="mb-[25px]">
          <Map
            origin={origin}
            destination={destination}
            waypoints={waypoints}
            mapHeight="270"
          />
        </div>
      )}
      <SummaryLoadDetails load={load} />
    </>
  );
};

export default LoadInfo;
