import React, { useEffect, useRef } from "react";

export type Coordinates = {
  address?: string;
  lat: number;
  lng: number;
};

interface MapProps {
  origin: Coordinates;
  destination: Coordinates;
  waypoints: Array<google.maps.DirectionsWaypoint>;
  mapHeight?: string;
}

export const Map: React.FC<MapProps> = ({
  origin,
  destination,
  waypoints,
  mapHeight = 450,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initMap = async () => {
      if (!window.google || !mapRef.current) return;

      const { Map } = (await google.maps.importLibrary(
        "maps",
      )) as google.maps.MapsLibrary;
      const { AdvancedMarkerElement } = (await google.maps.importLibrary(
        "marker",
      )) as google.maps.MarkerLibrary;

      const map = new Map(mapRef.current, {
        disableDefaultUI: true,
        mapId: import.meta.env.VITE_GOOGLE_MAP_ID,
      });

      const directionsService = new google.maps.DirectionsService();
      const directionsRenderer = new google.maps.DirectionsRenderer({
        map,
        suppressMarkers: true,
        polylineOptions: {
          strokeColor: "#2BAC76",
          strokeWeight: 2,
        },
      });

      const buildCircleMarker = () => {
        const div = document.createElement("div");
        div.className =
          "rounded-full w-[20px] h-[20px] bg-white border-[6px] border-success-300";
        return div;
      };
      const addCustomMarker = (position: Coordinates) => {
        new AdvancedMarkerElement({
          map: map,
          position,
          content: buildCircleMarker(),
        });
      };

      await directionsService.route(
        {
          origin,
          destination,
          waypoints,
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (response, status) => {
          if (status === google.maps.DirectionsStatus.OK && response) {
            directionsRenderer.setDirections(response);
            addCustomMarker(origin);
            addCustomMarker(destination);
            waypoints.forEach((waypoint) =>
              addCustomMarker(waypoint.location as Coordinates),
            );
          } else {
            console.error("Directions request failed due to ", status);
          }
        },
      );
    };

    initMap().then();
  }, []);

  return (
    <div
      ref={mapRef}
      style={{ height: `${mapHeight}px` }}
      className="w-full rounded-[8px]"
    />
  );
};
