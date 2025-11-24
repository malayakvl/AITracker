export type Coordinates = {
  lat: number;
  lng: number;
};

export async function getDrivingDistance(
  origin: Coordinates,
  destination: Coordinates,
): Promise<{ miles: number; text: string }> {
  return new Promise((resolve, reject) => {
    if (!window.google?.maps) {
      return reject(new Error("Google Maps SDK is not loaded"));
    }

    const service = new google.maps.DistanceMatrixService();

    service.getDistanceMatrix(
      {
        origins: [origin],
        destinations: [destination],
        travelMode: google.maps.TravelMode.DRIVING,
        unitSystem: google.maps.UnitSystem.IMPERIAL,
      },
      (response, status) => {
        if (status !== google.maps.DistanceMatrixStatus.OK || !response) {
          return reject(new Error(`DistanceMatrix failed: ${status}`));
        }

        const row = response.rows?.[0];
        const element = row?.elements?.[0];

        if (!element || element.status !== "OK") {
          return reject(
            new Error(`No route found: ${element?.status ?? "UNKNOWN"}`),
          );
        }

        const meters = element.distance.value;
        const miles = meters / 1609.344;
        const text = element.distance.text;
        resolve({ miles, text });
      },
    );
  });
}
